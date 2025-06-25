import Button from "../../common/Button";

interface ApproveButtonProps {
  className?: string;
  onClick: () => void;
}

const ApproveButton = ({ className, onClick }: ApproveButtonProps) => {
  const defaultProps =
    "h-[40px] w-[100px] rounded-3xl bg-[#298F6D] px-4 text-semibold text-white hover:bg-green-700 hover:font-bold";
  const classProps = className ? `${className} ${defaultProps}` : defaultProps;

  return <Button className={classProps} onClick={onClick} label={"Approve"} />;
};

export default ApproveButton;
