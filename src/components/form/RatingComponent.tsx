import Rating from "@mui/material/Rating";
import { useState } from "react";

interface RatingComponentProps {
  index: number;
  setAnswer: (index: number, rate: string) => void;
}

const RatingComponent = ({ index, setAnswer }: RatingComponentProps) => {
  const [value, setValue] = useState(0);

  return (
    <Rating
      name={value > 0 ? "simple-controlled" : "no-value"}
      value={value}
      onChange={(event, newValue) => {
        setValue(newValue ? newValue : 0);
        setAnswer(index, newValue?.toString() ?? "");
      }}
    />
  );
};

export default RatingComponent;
