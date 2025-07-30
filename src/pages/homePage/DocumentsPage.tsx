import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Button from "../../common/Button";
import { updateAllDocuments } from "../../redux/slices/documentsSlice";
import { DocumentFilters } from "../../models/DocumentFilters";
import TableFilters from "./components/TableFilters";
import DocumentTable from "./components/DocumentTable";
import ApproveAllDocumentsModal from "../../components/modal/ApproveAllDocumentsModal";
import {
  APPROVED_DOCUMENT,
  NOT_APPROVED_DOCUMENT,
} from "../../models/DocumentApprove";
import { toast } from "react-toastify";
import {
  ALL_DOCUMENTS_HAVE_BEEN_APPROVED_SUCCESS_MESSAGE,
  DOCUMENT_ALREADY_BEEN_APPROVED_WARN_MESSAGE,
} from "../../messages/toast-messages";
import { IoMdRefreshCircle as RefreshButton } from "react-icons/io";
import CircularProgress from "@mui/material/CircularProgress";
import { fetchDocuments } from "../../redux/api/fetchDocuments";
import { RootState } from "../../redux/store/app.redux.store";
import { useAppDispatch } from "../../hooks";
import { useMsal } from "@azure/msal-react";
import { getFormattedTimestamp } from "./helpers/document-page-helper-functions";
import { requestSetupApi } from "../../redux/api/requestSetupApi";
import { Plugin } from "../../redux/models/SetupApiResponse";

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
      documentsState: state.documentsApi,
      clientConfig: state.clientConfig,
      setupApi: state.setupApi,
    }),
  );

  const [showModal, setShowModal] = useState(false);

  const [currentFilter, setCurrentFilter] = useState(options[0]);

  const documents = documentsState.data?.KnowledgeAssistantInformationFrontend;

  const requestForSetupApi = () => {
    const setupApiUrl = clientConfig.data.setupApi ?? "";

    if (setupApiUrl) {
      dispatch(
        requestSetupApi({
          url: setupApiUrl,
          setupApiConfigId: "3",
          setupApiConfigKey: "setup-api-knowledge-assistant-2",
        }),
      );
    }
  };

  const requestForDocuments = (pluginList: Plugin[]) => {
    const url = clientConfig.data?.messageApi ?? "";
    const idToken = accounts && accounts.length > 0 ? accounts[0].idToken : "";

    const body = {
      session_id: "",
      token: idToken,
      timestamp: getFormattedTimestamp(),
      TagsReferenceDataFrontend: [],
      KnowledgeAssistantInformationFrontend: [],
      orch_config_id: pluginList[0].PluginKeys.orch_config_id,
      orch_config_key: pluginList[0].PluginKeys.orch_config_key,
    };

    if (url) {
      dispatch(fetchDocuments({ url, body }));
    }
  };

  useEffect(() => {
    // Request to /message
    const pluginList = setupApi?.data?.PluginList;

    if (
      !clientConfig.data?.messageApi ||
      !pluginList ||
      pluginList.length === 0 ||
      documents
    ) {
      return;
    }

    requestForDocuments(pluginList);
  }, [dispatch, clientConfig, setupApi]);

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

  const onConfirmClick = () => {
    if (!documents) {
      return;
    }

    const anyDocumentToApprove = documents.some(
      (d) => d.isChecked && d.isApproved === NOT_APPROVED_DOCUMENT,
    );

    if (!anyDocumentToApprove) {
      toast.warn(DOCUMENT_ALREADY_BEEN_APPROVED_WARN_MESSAGE);
      return;
    }

    const docs = documents.map((d) => {
      if (d.isChecked) {
        return { ...d, isApproved: APPROVED_DOCUMENT };
      }

      return d;
    });

    dispatch(updateAllDocuments(docs));

    toast.success(ALL_DOCUMENTS_HAVE_BEEN_APPROVED_SUCCESS_MESSAGE);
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

      {documentsState.loading ||
        (setupApi.loading && (
          <div className="m-8 flex justify-center">
            <CircularProgress color="success" />
          </div>
        ))}

      {documentsState.error ||
        (setupApi.error && (
          <div className="mt-2 flex justify-center text-red-700">
            The MI Expert is currently offline. We will be back online soon.
          </div>
        ))}

      {!documentsState.loading && documents && (
        <DocumentTable documents={documents} currentFilter={currentFilter} />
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
