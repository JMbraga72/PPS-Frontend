import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Checkbox from "./Checkbox";
import DocumentData from "../models/DocumentData";
import EditButton from "../components/buttons/EditButton";
import { APPROVED_DOCUMENT } from "../models/DocumentApprove";
import ApproveButton from "../components/buttons/ApproveButton";
import ApprovedButton from "../components/buttons/ApprovedButton";
import ApproveDocumentModal from "../components/modal/ApproveDocumentModal";
import { toast } from "react-toastify";
import {
  DOCUMENT_HAS_BEEN_APPROVED_SUCCESS_MESSAGE,
  ERROR_TRYING_TO_SAVE_DOCUMENT,
} from "../messages/toast-messages";
import { useMsal } from "@azure/msal-react";
import { getFormattedTimestamp } from "../pages/homePage/helpers/document-page-helper-functions";
import { fetchDocuments } from "../redux/api/fetchDocuments";
import { useAppDispatch } from "../hooks";
import { SetupApiState } from "../redux/slices/setupApiSlice";
import { ClientConfigState } from "../redux/slices/clientConfigSlice";
import { DocumentsSliceState } from "../redux/slices/documentsSlice";

interface TableRowProps {
  data: DocumentData;
  setData: (newData: DocumentData) => void;
  documentsState: DocumentsSliceState;
  setupApi: SetupApiState;
  clientConfig: ClientConfigState;
}

const TableRow = ({
  data,
  setData,
  documentsState,
  setupApi,
  clientConfig,
}: TableRowProps) => {
  const { accounts } = useMsal();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);

  const {
    isChecked,
    document_name: documentName,
    document_information: documentInformation,
    version,
    topic,
    summarization,
    tags,
    status,
  } = data;

  const summ = summarization ?? "";

  const summary = summ.length <= 100 ? summ : summ.substring(0, 100) + "...";

  const docInfo =
    documentInformation.length <= 100
      ? documentInformation
      : documentInformation.substring(0, 100) + "...";

  const isApproved: boolean = status === APPROVED_DOCUMENT;

  const onCheckedChange = () => {
    setData({ ...data, isChecked: !isChecked });
  };

  const onEditButtonClick = () => {
    navigate(
      `/documents?documentName=${documentName.replace("#", "@")}&version=${version}`,
    );
  };

  const hideModal = () => {
    setShowModal(false);
  };

  const openModal = () => {
    setShowModal(true);
  };

  const showToastFeedback = (success: boolean) => {
    if (success) {
      toast.success(DOCUMENT_HAS_BEEN_APPROVED_SUCCESS_MESSAGE);
      return;
    }

    toast.error(ERROR_TRYING_TO_SAVE_DOCUMENT);
  };

  const onConfirmClick = () => {
    const pluginList = setupApi?.data?.PluginList;

    if (!pluginList) {
      return;
    }

    const url = clientConfig.data?.messageApi ?? "";
    const idToken =
      accounts && accounts.length > 0 ? accounts[0].idToken?.toString() : "";

    const newDocument: DocumentData = {
      ...data,
      status: APPROVED_DOCUMENT,
    };

    const body = new FormData();

    body.append("session_id", documentsState.data?.id ?? "");
    body.append("token", idToken ?? "");
    body.append("timestamp", getFormattedTimestamp());
    body.append(
      "KnowledgeAssistantInformationFrontend",
      JSON.stringify([newDocument]),
    );
    body.append("orch_config_id", pluginList[0].PluginKeys.orch_config_id);
    body.append("orch_config_key", pluginList[0].PluginKeys.orch_config_key);

    if (url) {
      dispatch(fetchDocuments({ url, body, callback: showToastFeedback }));
    }
  };

  return (
    <>
      <tr className="border border-[#DCDCDC]">
        <td>
          <Checkbox checked={isChecked} onChange={onCheckedChange} />
        </td>
        <td className="text-left text-xs sm:text-sm">{documentName}</td>
        <td className="text-xs sm:text-sm">{version}</td>
        <td className="text-xs sm:text-sm">{docInfo}</td>
        <td className="text-xs sm:text-sm">{topic}</td>
        <td className="text-xs sm:text-sm">{summary}</td>
        <td className="text-xs sm:text-sm">{tags.join(", ")}</td>
        <td className="text-right">
          <EditButton disabled={isApproved} onClick={onEditButtonClick} />
        </td>
        <td>
          {isApproved && <ApprovedButton className="mx-4" />}
          {!isApproved && (
            <ApproveButton className="mx-4" onClick={openModal} />
          )}
        </td>
      </tr>
      {showModal && (
        <ApproveDocumentModal
          documentName={documentName}
          onConfirmClick={onConfirmClick}
          onCancelClick={hideModal}
        />
      )}
    </>
  );
};

export default TableRow;
