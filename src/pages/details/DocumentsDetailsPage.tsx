import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Logo2gthr from "../../components/Logo2gthr";
import DocumentEditTable from "../../components/DocumentEditTable";
import Button from "../../common/Button";
import Modal from "../../common/Modal";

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
    //setShowModal(true);
  };

  const onApproveClick = () => {};

  return (
    <>
      <Logo2gthr />
      {id && (
        <>
          <DocumentEditTable id={id} />

          <div className="mt-4 flex justify-end gap-4">
            <Button
              className="w-[100px] rounded-3xl bg-black px-4 py-2 text-white hover:font-bold"
              onClick={onBackClick}
              label={"Cancel"}
            />
            <Button
              className="w-[100px] cursor-not-allowed rounded-3xl bg-[#6C6C6C] px-4 py-2 text-white"
              onClick={onSaveClick}
              label={"Save"}
            />
            <Button
              className="w-[100px] rounded-3xl bg-[#298F6D] px-4 py-2 text-white hover:bg-green-700 hover:font-bold"
              onClick={onApproveClick}
              label={"Approve"}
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
