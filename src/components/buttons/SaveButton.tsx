import Button from "../../common/Button";

interface SaveButtonProps {
  enabled: boolean;
  onClick: () => void;
}

const SaveButton = ({ enabled, onClick }: SaveButtonProps) => {
  const disabledState =
    "w-[100px] cursor-not-allowed rounded-3xl bg-[#6C6C6C] px-4 py-2 text-white text-semibold";
  const enabledState =
    "w-[100px] rounded-3xl bg-[#298F6D] px-4 py-2 text-white text-semibold hover:bg-green-700 hover:font-bold";

  return (
    <Button
      className={enabled ? enabledState : disabledState}
      onClick={onClick}
      label={"Save"}
    />
  );
};

export default SaveButton;
