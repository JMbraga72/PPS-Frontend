interface ButtonProps {
  label: string;
  className: string;
  enabled?: boolean;
  onClick?: () => void;
}

const Button = ({ label, enabled = true, className, onClick }: ButtonProps) => {
  return (
    <button className={className} onClick={onClick} disabled={enabled}>
      {label}
    </button>
  );
};

export default Button;
