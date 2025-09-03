import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import DocumentEditTable from "./components/DocumentEditTable";
import CancelButton from "../../components/buttons/CancelButton";
import ApproveButton from "../../components/buttons/ApproveButton";
import DocumentData from "../../models/DocumentData";
import areTagsEqual from "./helpers/areTagsEqual";
import {
  APPROVED_DOCUMENT,
  NOT_APPROVED_DOCUMENT,
} from "../../models/DocumentApprove";
import ConfirmSaveModal from "../../components/modal/ConfirmSaveModal";
import ApproveDocumentModal from "../../components/modal/ApproveDocumentModal";
import ApprovedButton from "../../components/buttons/ApprovedButton";
import { toast } from "react-toastify";
import {
  ERROR_TRYING_TO_SAVE_DOCUMENT,
  SAVE_SUCCESS_MESSAGE,
} from "../../messages/toast-messages";
import { useAppDispatch, useQuery } from "../../hooks";
import { RootState } from "../../redux/store/app.redux.store";
import { DocumentTag } from "../../models/DocumentTag";
import { useMsal } from "@azure/msal-react";
import { sendDocumentsToBackend } from "../../redux/api/sendDocumentsToBackend";
import { getPreparedMessageBody } from "../../helpers";
import CircularProgress from "@mui/material/CircularProgress";
import { getFormattedTimestamp } from "../homePage/helpers/document-page-helper-functions";

const DocumentsDetailsPage = () => {
  const { accounts } = useMsal();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const query = useQuery();

  const { documents, clientConfig, setupApi } = useSelector(
    (state: RootState) => ({
      documents: state.documents,
      setupApi: state.setupApi,
      clientConfig: state.clientConfig,
    }),
  );

  const allTags: string[] = (
    documents.data?.TagsReferenceDataFrontend ?? []
  ).map((t) => t.name);

  const documentSearchQuery = query.get("documentName");
  const version = query.get("version") ?? "0";

  const documentName = documentSearchQuery?.replace("@", "#");

  const allDocuments = documents.data?.KnowledgeAssistantInformationFrontend;

  const documentToEdit: DocumentData | undefined = allDocuments?.find(
    (d) => d.document_name === documentName && +d.version === +version,
  );

  const tags: string[] = documentToEdit?.tags ?? [];
  const defaultTags = tags.filter((t) => allTags.includes(t));

  const isApproved: boolean =
    documentToEdit !== undefined && documentToEdit.status === APPROVED_DOCUMENT;

  const [newTagsToCreate, setNewTagsToCreate] = useState<DocumentTag[]>([]);
  const [selectedTags, setSelectedTags] = useState(defaultTags);

  const [enabledSave, setEnabledSave] = useState(false);

  useEffect(() => {
    const result =
      documentToEdit !== undefined &&
      !areTagsEqual(documentToEdit.tags, selectedTags);

    setEnabledSave(result);
  }, [documentToEdit?.tags, selectedTags]);

  const [showSaveConfirmModal, setSaveShowConfirmModal] = useState(false);
  const [showApproveConfirmModal, setShowApproveConfirmModal] = useState(false);

  const saveDocument = (document: DocumentData) => {
    // Update document version to +1
    // Call save document
    const updatedDocument: DocumentData = {
      ...document,
      version: document.version + 1,
      tags: selectedTags,
    };

    const url = clientConfig.data.messageApi;

    const plugin = setupApi.data?.PluginList[0];

    if (!plugin || !url) {
      return;
    }

    // Filter: Only add new tags that were inserted into the document
    const tagsToCreate = newTagsToCreate.filter(({ name }) =>
      updatedDocument.tags.includes(name),
    );

    // Api call: Save New Tags and Save Document
    const body = new FormData();

    body.append("session_id", documents.data?.id ?? "");
    body.append("token", accounts[0].idToken ?? "");
    body.append("timestamp", getFormattedTimestamp());
    body.append(
      "TagsReferenceDataFrontend",
      JSON.stringify(tagsToCreate.length > 0 ? [...tagsToCreate] : []),
    );
    body.append(
      "KnowledgeAssistantInformationFrontend",
      JSON.stringify([updatedDocument]),
    );
    body.append("orch_config_id", plugin.PluginKeys.orch_config_id ?? "");
    body.append("orch_config_key", plugin.PluginKeys.orch_config_key ?? "");

    const callbackFn = (success: boolean) => {
      if (!success) {
        console.error(documents.error);
        toast.error(ERROR_TRYING_TO_SAVE_DOCUMENT);
        return;
      }

      toast.success(SAVE_SUCCESS_MESSAGE);
      onBackClick();
    };

    dispatch(sendDocumentsToBackend({ url, body, callback: callbackFn }));
  };

  const onBackClick = () => {
    navigate(-1);
  };

  const onApproveClick = () => {
    setShowApproveConfirmModal(true);
  };

  const onApproveCancelClick = () => {
    setShowApproveConfirmModal(false);
  };

  const onApproveConfirmClick = () => {
    if (!documentToEdit || accounts.length === 0) {
      return;
    }

    const updatedDocument: DocumentData = {
      ...documentToEdit,
      status: APPROVED_DOCUMENT,
    };

    saveDocument(updatedDocument);
  };

  const onSaveClick = () => {
    setSaveShowConfirmModal(true);
  };

  const onSaveModalCancelClick = () => {
    setSaveShowConfirmModal(false);
  };

  const onSaveModalConfirmClick = () => {
    if (!documentToEdit || accounts.length === 0) {
      return;
    }

    // Update document version to +1
    // Call save document
    const updatedDocument: DocumentData = {
      ...documentToEdit,
      status: NOT_APPROVED_DOCUMENT,
    };

    saveDocument(updatedDocument);
  };

  return (
    <>
      {!documentToEdit && <div>Document not found...</div>}

      {documentToEdit && (
        <>
          <DocumentEditTable
            document={documentToEdit}
            newTagsToCreate={newTagsToCreate}
            setNewTagsToCreate={setNewTagsToCreate}
            selectedTags={selectedTags}
            setSelectedTags={setSelectedTags}
          />

          <div className="my-1 mt-4 flex justify-end gap-4">
            <CancelButton onClick={onBackClick} />

            {documents.loading && (
              <CircularProgress className="m-1" color="success" />
            )}

            {/*!documentsApi.loading && (
              <SaveButton enabled={enabledSave} onClick={onSaveClick} />
            ) */}

            {!documents.loading && isApproved && <ApprovedButton />}
            {!documents.loading && !isApproved && (
              <ApproveButton onClick={onApproveClick} />
            )}
          </div>

          {showSaveConfirmModal && (
            <ConfirmSaveModal
              onConfirmClick={onSaveModalConfirmClick}
              onCancelClick={onSaveModalCancelClick}
            />
          )}

          {showApproveConfirmModal && (
            <ApproveDocumentModal
              documentName={documentName ?? ""}
              onConfirmClick={onApproveConfirmClick}
              onCancelClick={onApproveCancelClick}
            />
          )}
        </>
      )}
    </>
  );
};

export default DocumentsDetailsPage;
