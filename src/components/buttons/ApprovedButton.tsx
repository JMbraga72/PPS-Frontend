import Button from "../../common/Button";

interface ApprovedButtonProps {
  className?: string;
}

const ApprovedButton = ({ className }: ApprovedButtonProps) => {
  const defaultProps =
    "h-[40px] w-[100px] cursor-not-allowed rounded-3xl bg-[#0B4632] px-4 text-sm font-semibold text-white";
  const classProps = className ? `${className} ${defaultProps}` : defaultProps;

  return <Button className={classProps} label="Approved" />;
};

export default ApprovedButton;
