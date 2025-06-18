import { useState } from "react";

const options = ["All", "Approved", "Not Approved"];

const TableFilters = () => {
  const [value, setValue] = useState("All");

  const onChangeClick = (event: any) => {
    setValue(event.target.value);
  };

  return (
    <div className="flex gap-4">
      {options.map((opt) => (
        <label
          key={`radio-opt-${opt}`}
          className="inline-flex cursor-pointer items-center"
        >
          <input
            type="radio"
            name="option"
            value={opt}
            className="peer hidden"
            checked={value === opt}
            onChange={onChangeClick}
          />
          <div className="h-4 w-4 rounded-full border-[3px] border-[#DCDCDC] bg-[#DCDCDC] peer-checked:bg-[#298F6D]"></div>
          <span className="ml-2">{opt}</span>
        </label>
      ))}
    </div>
  );
};

export default TableFilters;
