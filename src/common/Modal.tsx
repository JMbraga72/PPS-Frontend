import Button from "./Button";

interface ModalProps {
  children: React.ReactNode;
  onCancelClick: () => void;
  onConfirmClick: () => void;
}

const Modal = ({ children, onCancelClick, onConfirmClick }: ModalProps) => {
  return (
    <div
      id="confirmDialog"
      className="fixed inset-0 z-10 flex items-center justify-center bg-black bg-opacity-50"
      onClick={onCancelClick}
    >
      <div className="w-96 rounded-lg bg-white p-4 shadow-lg">
        <h2 className="mb-4 text-xl font-semibold">Confirmation to Approve</h2>
        <p className="mb-6">{children}</p>
        <div className="flex justify-end gap-4">
          <Button
            className="rounded-3xl bg-black px-4 py-2 text-white hover:font-bold"
            label={"Cancel"}
            onClick={onCancelClick}
          />
          <Button
            className="h-[40px] rounded-3xl bg-[#298F6D] px-4 text-sm font-bold text-white hover:bg-green-700"
            label={"Confirm"}
            onClick={onConfirmClick}
          />
        </div>
      </div>
    </div>
  );
};

export default Modal;
