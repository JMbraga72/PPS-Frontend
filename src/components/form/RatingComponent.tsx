import Rating from "@mui/material/Rating";
import { useState } from "react";

interface RatingComponentProps {
  id: string;
  index: number;
  setAnswer: (id: string, index: number, rate: string) => void;
}

const RatingComponent = ({ id, index, setAnswer }: RatingComponentProps) => {
  const [value, setValue] = useState(0);

  return (
    <Rating
      name={value > 0 ? "simple-controlled" : "no-value"}
      value={value}
      onChange={(_, newValue) => {
        setValue(newValue ? newValue : 0);
        setAnswer(id, index, newValue?.toString() ?? "");
      }}
    />
  );
};

export default RatingComponent;
