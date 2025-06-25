import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Logo2gthr from "../../common/Logo2gthr";
import DocumentEditTable from "./components/DocumentEditTable";
import CancelButton from "../../components/buttons/CancelButton";
import ApproveButton from "../../components/buttons/ApproveButton";
import SaveButton from "../../components/buttons/SaveButton";
import DocumentData from "../../models/DocumentData";
import {
  DocumentsState,
  updateDocument,
} from "../../redux/slices/documentsSlice";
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

const DocumentsDetailsPage = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const { id } = useParams();

  const documentToEdit: DocumentData | undefined = useSelector(
    (state: DocumentsState) => state.documents.find((doc) => doc.id === id),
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
    const currentVersion: string = documentToEdit.version;

    const versionNumber: number = +currentVersion.split("v")[1];

    const updatedDocument: DocumentData = {
      ...documentToEdit,
      version: `v${versionNumber + 1}`,
      tags: selectedTags,
      isApproved: NOT_APPROVED_DOCUMENT,
    };

    dispatch(updateDocument(updatedDocument));

    toast.success(SAVE_SUCCESS_MESSAGE);
  };

  return (
    <>
      <Logo2gthr />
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
              documentName={documentToEdit.documentName}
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
