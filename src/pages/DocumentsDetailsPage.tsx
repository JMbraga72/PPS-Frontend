import { useNavigate, useParams } from "react-router-dom";
import Logo2gthr from "../components/Logo2gthr";
import DocumentEditTable from "../components/DocumentEditTable";
import Button from "../common/Button";
import { useState } from "react";
import Modal from "../common/Modal";

const DocumentsDetailsPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [showModal, setShowModal] = useState(false);

  const onBackClick = () => {
    navigate(-1);
  };

  const onModalCancelClick = () => {
    setShowModal(false);
  };

  const onModalConfirmClick = () => {
    // Update document version to +1
    // Call save document
  };

  const onSaveClick = () => {
    setShowModal(true);
  };

  return (
    <>
      <Logo2gthr />
      {id && (
        <>
          <DocumentEditTable id={id} />
          <div className="mt-2 flex justify-end">
            <Button
              className="mx-2 rounded-3xl bg-black px-4 py-2 text-white hover:font-bold"
              onClick={onBackClick}
              label={"Cancel"}
            />
            <Button
              className="mx-2 rounded-3xl bg-[#298F6D] px-4 py-2 text-white hover:bg-green-700 hover:font-bold"
              onClick={onSaveClick}
              label={"Save"}
            />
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
