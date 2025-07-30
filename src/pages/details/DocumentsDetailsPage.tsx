import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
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
  SAVE_SUCCESS_MESSAGE,
} from "../../messages/toast-messages";
import { useQuery } from "../../hooks";
import { RootState } from "../../redux/store/app.redux.store";

const DocumentsDetailsPage = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const query = useQuery();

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
    documentToEdit !== undefined &&
    documentToEdit.isApproved === APPROVED_DOCUMENT;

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
      isApproved: APPROVED_DOCUMENT,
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
    if (!documentToEdit) {
      return;
    }

    // Update document version to +1
    // Call save document
    const versionNumber: number = +documentToEdit.version;

    const updatedDocument: DocumentData = {
      ...documentToEdit,
      version: versionNumber,
      tags: selectedTags,
      isApproved: NOT_APPROVED_DOCUMENT,
    };

    dispatch(updateDocument(updatedDocument));

    toast.success(SAVE_SUCCESS_MESSAGE);
  };

  return (
    <>
      {!documentToEdit && <div>Document not found...</div>}

      {documentToEdit && (
        <>
          <DocumentEditTable
            document={documentToEdit}
            selectedTags={selectedTags}
            setSelectedTags={setSelectedTags}
          />

          <div className="mt-4 flex justify-end gap-4">
            <CancelButton onClick={onBackClick} />

            <SaveButton enabled={enabledSave} onClick={onSaveClick} />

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
