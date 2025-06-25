import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import Logo2gthr from "../../common/Logo2gthr";
import DocumentEditTable from "./components/DocumentEditTable";
import Modal from "../../common/Modal";
import CancelButton from "../../components/buttons/CancelButton";
import ApproveButton from "../../components/buttons/ApproveButton";
import SaveButton from "../../components/buttons/SaveButton";
import DocumentData from "../../models/DocumentData";
import {
  DocumentsState,
  updateDocument,
} from "../../redux/slices/documentsSlice";
import areTagsEqual from "./helpers/areTagsEqual";

const DocumentsDetailsPage = () => {
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const { id } = useParams();

  const documentToEdit: DocumentData | undefined = useSelector(
    (state: DocumentsState) => state.documents.find((doc) => doc.id === id),
  );

  const [selectedTags, setSelectedTags] = useState(documentToEdit?.tags ?? []);

  const [enabledSave, setEnabledSave] = useState(false);

  useEffect(() => {
    const result =
      documentToEdit !== undefined &&
      !areTagsEqual(documentToEdit.tags, selectedTags);

    setEnabledSave(result);
  }, [documentToEdit?.tags, selectedTags]);

  const [showModal, setShowModal] = useState(false);

  const onBackClick = () => {
    navigate(-1);
  };

  const onModalCancelClick = () => {
    setShowModal(false);
  };

  const onModalConfirmClick = () => {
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
    };

    dispatch(updateDocument(updatedDocument));
  };

  const onSaveClick = () => {
    setShowModal(true);
  };

  const onApproveClick = () => {};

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

            <ApproveButton onClick={onApproveClick} />
          </div>

          {showModal && (
            <Modal
              onCancelClick={onModalCancelClick}
              onConfirmClick={onModalConfirmClick}
            >
              Are you sure you want to save the changes?
            </Modal>
          )}
        </>
      )}
    </>
  );
};

export default DocumentsDetailsPage;
