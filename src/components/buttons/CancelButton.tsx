import Button from "../../common/Button";

interface CancelButtonProps {
  onClick: () => void;
}

const CancelButton = ({ onClick }: CancelButtonProps) => {
  return (
    <Button
      className="text-semibold w-[100px] rounded-3xl bg-black px-4 py-2 text-white hover:font-bold"
      onClick={onClick}
      label={"Cancel"}
    />
  );
};

export default CancelButton;
