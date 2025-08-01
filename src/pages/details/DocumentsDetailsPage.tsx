import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import DocumentEditTable from "./components/DocumentEditTable";
import CancelButton from "../../components/buttons/CancelButton";
import ApproveButton from "../../components/buttons/ApproveButton";
import SaveButton from "../../components/buttons/SaveButton";
import DocumentData from "../../models/DocumentData";
import { updateDocument } from "../../redux/slices/documentsSlice";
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
  DOCUMENT_HAS_BEEN_APPROVED_SUCCESS_MESSAGE,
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

const DocumentsDetailsPage = () => {
  const { accounts } = useMsal();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const query = useQuery();

  const { documentsApi, clientConfig, setupApi } = useSelector(
    (state: RootState) => ({
      documentsApi: state.documentsApi,
      setupApi: state.setupApi,
      clientConfig: state.clientConfig,
    }),
  );

  const documentSearchQuery = query.get("documentName");

  const documentName = documentSearchQuery?.replace("@", "#");

  const allDocuments = useSelector(
    (state: RootState) =>
      state.documentsApi.data?.KnowledgeAssistantInformationFrontend,
  );

  const documentToEdit: DocumentData | undefined = allDocuments?.find(
    (d) => d.document_name === documentName,
  );

  const isApproved: boolean =
    documentToEdit !== undefined && documentToEdit.status === APPROVED_DOCUMENT;

  const [newTagsToCreate, setNewTagsToCreate] = useState<DocumentTag[]>([]);
  const [selectedTags, setSelectedTags] = useState(documentToEdit?.tags ?? []);

  const [enabledSave, setEnabledSave] = useState(false);

  useEffect(() => {
    const result =
      documentToEdit !== undefined &&
      !areTagsEqual(documentToEdit.tags, selectedTags);

    setEnabledSave(result);
  }, [documentToEdit?.tags, selectedTags]);

  const [showSaveConfirmModal, setSaveShowConfirmModal] = useState(false);
  const [showApproveConfirmModal, setShowApproveConfirmModal] = useState(false);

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
    if (!documentToEdit) {
      return;
    }

    const updatedDocument: DocumentData = {
      ...documentToEdit,
      status: APPROVED_DOCUMENT,
    };

    dispatch(updateDocument(updatedDocument));

    toast.success(DOCUMENT_HAS_BEEN_APPROVED_SUCCESS_MESSAGE);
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
      version: documentToEdit.version + 1,
      tags: selectedTags,
      status: NOT_APPROVED_DOCUMENT,
    };

    const preparedBody = getPreparedMessageBody(
      documentsApi,
      setupApi,
      clientConfig,
      accounts[0],
    );

    if (!preparedBody) {
      return;
    }

    // Api call: Save New Tags and Save Document
    const body = {
      ...preparedBody.body,
      TagsReferenceDataFrontend:
        newTagsToCreate.length > 0 ? [...newTagsToCreate] : undefined,
      KnowledgeAssistantInformationFrontend: [updatedDocument],
    };

    dispatch(sendDocumentsToBackend({ url: preparedBody.url, body }));
  };

  useEffect(() => {
    const { loading, error } = documentsApi;

    if (loading || !enabledSave) {
      return;
    }

    if (!loading && !error) {
      toast.success(SAVE_SUCCESS_MESSAGE);
    }

    if (!loading && error) {
      toast.error(ERROR_TRYING_TO_SAVE_DOCUMENT);
    }
  }, [documentsApi.loading, documentsApi.error]);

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

            {documentsApi.loading && (
              <CircularProgress className="m-1" color="success" />
            )}
            {!documentsApi.loading && (
              <SaveButton enabled={enabledSave} onClick={onSaveClick} />
            )}

            {isApproved && <ApprovedButton />}
            {!isApproved && <ApproveButton onClick={onApproveClick} />}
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
