import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";

interface RadioGroupComponentProps {
  id: string;
  question: string;
  questionIndex: number;
  answers: string[];
  onChange: (
    id: string,
    question: string,
    questionIndex: number,
    value: string
  ) => void;
}

const RadioGroupComponent = ({
  id,
  question,
  questionIndex,
  answers,
  onChange,
}: RadioGroupComponentProps) => {
  const ariaLabelledById = `form-${id}-radiogroup`;

  return (
    <FormControl>
      <RadioGroup aria-labelledby={ariaLabelledById} name="form">
        {answers.map((answer) => (
          <FormControlLabel
            key={`answer-${id}-${answer}`}
            value={answer}
            control={
              <Radio
                size="small"
                onChange={(event) =>
                  onChange(id, question, questionIndex, event.target.value)
                }
              />
            }
            label={answer}
          ></FormControlLabel>
        ))}
      </RadioGroup>
    </FormControl>
  );
};

export default RadioGroupComponent;
