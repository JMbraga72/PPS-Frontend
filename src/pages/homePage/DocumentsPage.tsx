import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import Button from "../../common/Button";
import { DocumentFilters } from "../../models/DocumentFilters";
import TableFilters from "./components/TableFilters";
import ApproveAllDocumentsModal from "../../components/modal/ApproveAllDocumentsModal";
import { APPROVED_DOCUMENT } from "../../models/DocumentApprove";
import {
  ALL_DOCUMENTS_HAVE_BEEN_APPROVED_SUCCESS_MESSAGE,
  DOCUMENT_ALREADY_BEEN_APPROVED_WARN_MESSAGE,
  ERROR_TRYING_TO_SAVE_MULTIPLE_DOCUMENTS,
  MAXIMUM_DOCUMENTS_TO_APPROVE,
} from "../../messages/toast-messages";
import { IoMdRefreshCircle as RefreshButton } from "react-icons/io";
import { fetchDocuments } from "../../redux/api/fetchDocuments";
import { RootState } from "../../redux/store/app.redux.store";
import { useAppDispatch } from "../../hooks";
import { useMsal } from "@azure/msal-react";
import { getFormattedTimestamp } from "./helpers/document-page-helper-functions";
import { requestSetupApi } from "../../redux/api/requestSetupApi";
import { Plugin } from "../../redux/models/SetupApiResponse";
import DocumentData from "../../models/DocumentData";
import DocumentsData from "./components/DocumentsData";

const MAX_DOCUMENTS_TO_APPROVE = 20;

const enabledClassName =
  "mx-4 rounded-3xl w-[100px] bg-[#298F6D] px-4 py-2 text-white hover:bg-green-700 hover:font-bold";
const disabledClassName =
  "mx-4 rounded-3xl w-[100px] bg-[#6C6C6C] px-4 py-2 text-white cursor-not-allowed";

const options: DocumentFilters[] = [
  DocumentFilters.All,
  DocumentFilters.APPROVED,
  DocumentFilters.NOT_APPROVED,
];

const DocumentsPage = () => {
  const dispatch = useAppDispatch();
  const { accounts } = useMsal();

  const { documentsState, clientConfig, setupApi } = useSelector(
    (state: RootState) => ({
      documentsState: state.documents,
      clientConfig: state.clientConfig,
      setupApi: state.setupApi,
    }),
  );

  const [showModal, setShowModal] = useState(false);

  const [currentFilter, setCurrentFilter] = useState(options[2]);

  const knowledgeAssistantInfo = documentsState.data?.KnowledgeAssistantInformationFrontend ?? [];

  // Filter and sort the full array, do not slice or limit here
  const filteredDocuments = knowledgeAssistantInfo.filter((doc) => {
    if (currentFilter === DocumentFilters.All) return true;
    if (currentFilter === DocumentFilters.APPROVED) return doc.status === APPROVED_DOCUMENT;
    if (currentFilter === DocumentFilters.NOT_APPROVED) return doc.status !== APPROVED_DOCUMENT;
    return true;
  });

  const documents = filteredDocuments.sort(
    (a: DocumentData, b: DocumentData) => b.version - a.version,
  );
  
  const requestForSetupApi = () => {
    const setupApiUrl = clientConfig.data.setupApi ?? "";

    if (setupApiUrl) {
      var idToken = accounts && accounts.length > 0 && accounts[0].idToken ? accounts[0].idToken : "";
      const userEmail = accounts && accounts.length > 0 && accounts[0].username ? accounts[0].username : "";

      if (idToken === "" || !idToken) {
        idToken = localStorage.getItem("Token") || "";
      }
      
      dispatch(
        requestSetupApi({
          url: setupApiUrl,
          setupApiConfigId: "3",
          setupApiConfigKey: "setup-api-knowledge-assistant-2",
          token: idToken,
          userEmail: userEmail
        }),
      );
    }
  };

  const requestForDocuments = (pluginList: Plugin[]) => {
    const url = clientConfig.data?.messageApi ?? "";
    var idToken = accounts && accounts.length > 0 ? accounts[0].idToken : "";
    const userEmail = accounts && accounts.length > 0 && accounts[0].username ? accounts[0].username : "";

    if (idToken === "" || !idToken) {
      idToken = localStorage.getItem("Token") || "";
    }

    const body = new FormData();

    body.append("user_email", userEmail || "");
    body.append("session_id", "");
    body.append("token", idToken ?? "");
    body.append("timestamp", getFormattedTimestamp());
    body.append("KnowledgeAssistantInformationFrontend", JSON.stringify([]));
    body.append("TagsReferenceDataFrontend", JSON.stringify([]));
    body.append("orch_config_id", pluginList[0].PluginKeys.orch_config_id);
    body.append("orch_config_key", pluginList[0].PluginKeys.orch_config_key);

    if (url) {
      dispatch(fetchDocuments({ url, body }));
    }
  };

  // First, load setupApi when clientConfig is ready
  useEffect(() => {
    if (!clientConfig?.data?.setupApi) {
      return;
    }
    requestForSetupApi();
  }, [clientConfig]);

  // Then, only fetch documents after setupApi is loaded
  useEffect(() => {
    const pluginList = setupApi?.data?.PluginList;
    const messageApiReady = !!clientConfig.data?.messageApi;
    const pluginsReady = Array.isArray(pluginList) && pluginList.length > 0;

    if (!messageApiReady || !pluginsReady) {
      return;
    }

    requestForDocuments(pluginList);
  }, [setupApi]);

  useEffect(() => {
    // Request to /setupApi
    if (!clientConfig?.data?.setupApi) {
      return;
    }

    requestForSetupApi();
  }, [dispatch, clientConfig]);

  const onApproveClick = () => {
    setShowModal(true);
  };

  const onCancelClick = () => {
    setShowModal(false);
  };

  const showToastFeedback = (success: boolean) => {
    if (success) {
      toast.success(ALL_DOCUMENTS_HAVE_BEEN_APPROVED_SUCCESS_MESSAGE);
      return;
    }

    toast.error(ERROR_TRYING_TO_SAVE_MULTIPLE_DOCUMENTS);
  };

  const onConfirmClick = () => {
    const pluginList = setupApi?.data?.PluginList;

    if (!documents || !pluginList || pluginList.length === 0) {
      return;
    }

    const docs: DocumentData[] = documents.filter(
      (d) => d.isChecked && d.status !== APPROVED_DOCUMENT,
    );

    if (docs.length > MAX_DOCUMENTS_TO_APPROVE) {
      toast.warn(MAXIMUM_DOCUMENTS_TO_APPROVE);
      return;
    }

    if (docs.length === 0) {
      toast.warn(DOCUMENT_ALREADY_BEEN_APPROVED_WARN_MESSAGE);
      return;
    }

    const docsToApprove = docs.map((d) => ({
      ...d,
      status: APPROVED_DOCUMENT,
    }));

    const url = clientConfig.data?.messageApi ?? "";
    const idToken = accounts && accounts.length > 0 ? accounts[0].idToken : "";

    const body = new FormData();

    body.append("session_id", "");
    body.append("token", idToken ?? "");
    body.append("timestamp", getFormattedTimestamp());
    body.append(
      "KnowledgeAssistantInformationFrontend",
      JSON.stringify(docsToApprove),
    );
    body.append("orch_config_id", pluginList[0].PluginKeys.orch_config_id);
    body.append("orch_config_key", pluginList[0].PluginKeys.orch_config_key);

    if (url) {
      dispatch(fetchDocuments({ url, body, callback: showToastFeedback }));
    }
  };

  const onRefreshButtonClick = () => {
    if (!setupApi.data) {
      requestForSetupApi();
      return;
    }

    const pluginList = setupApi?.data?.PluginList;

    // Request to /message
    pluginList && requestForDocuments(pluginList);
  };

  const enabled: boolean =
    documents !== undefined && documents.some((d) => d.isChecked);

  const hasError = documentsState.error !== null || setupApi.error !== null;

  return (
    <div className="flex flex-col">
      <div className="flex justify-between">
        <TableFilters
          currentFilter={currentFilter}
          setCurrentFilter={setCurrentFilter}
        />

        <div className="flex justify-end">
          <RefreshButton
            className="cursor-pointer"
            size={40}
            onClick={onRefreshButtonClick}
          />
          <Button
            className={enabled ? enabledClassName : disabledClassName}
            label={"Approve"}
            onClick={onApproveClick}
          />
        </div>
      </div>

      <DocumentsData documents={documents} currentFilter={currentFilter} />

      {hasError && documents.length === 0 && (
        <div className="mt-2 flex justify-center text-red-700">
          {documentsState.error}
          <p>Please try refreshing the page, or logout and login again.</p>
        </div>
      )}

      {showModal && (
        <ApproveAllDocumentsModal
          onConfirmClick={onConfirmClick}
          onCancelClick={onCancelClick}
        />
      )}
    </div>
  );
};

export default DocumentsPage;
