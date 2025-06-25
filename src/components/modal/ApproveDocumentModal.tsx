import Modal from "../../common/Modal";

interface ApproveDocumentModalProps {
  documentName: string;
  onConfirmClick: () => void;
  onCancelClick: () => void;
}

const ApproveDocumentModal = ({
  documentName,
  onConfirmClick,
  onCancelClick,
}: ApproveDocumentModalProps) => {
  return (
    <Modal onCancelClick={onCancelClick} onConfirmClick={onConfirmClick}>
      Are you sure you want to approve the document{" "}
      <strong>{documentName}</strong>?
    </Modal>
  );
};

export default ApproveDocumentModal;
