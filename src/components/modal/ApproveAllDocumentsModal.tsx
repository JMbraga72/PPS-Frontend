import Modal from "../../common/Modal";

interface ApproveAllDocumentsModalProps {
  onConfirmClick: () => void;
  onCancelClick: () => void;
}

const ApproveAllDocumentsModal = ({
  onConfirmClick,
  onCancelClick,
}: ApproveAllDocumentsModalProps) => {
  return (
    <Modal onCancelClick={onCancelClick} onConfirmClick={onConfirmClick}>
      Are you sure you want to approve all selected documents?
    </Modal>
  );
};

export default ApproveAllDocumentsModal;
