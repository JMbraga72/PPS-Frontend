import Modal from "../../common/Modal";

interface ConfirmSaveModalProps {
  onConfirmClick: () => void;
  onCancelClick: () => void;
}

const ConfirmSaveModal = ({
  onConfirmClick,
  onCancelClick,
}: ConfirmSaveModalProps) => {
  return (
    <Modal onConfirmClick={onConfirmClick} onCancelClick={onCancelClick}>
      Are you sure you want to save the changes?
    </Modal>
  );
};

export default ConfirmSaveModal;
