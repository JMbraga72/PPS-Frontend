import Checkbox from "./Checkbox";
import DocumentData from "../models/DocumentData";
import EditButton from "../components/EditButton";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

interface TableRowProps {
  data: DocumentData;
  setData: (newData: DocumentData) => void;
}

const TableRow = ({ data, setData }: TableRowProps) => {
  const navigate = useNavigate();

  const {
    isChecked,
    documentName,
    version,
    transcription,
    topic,
    summary,
    tags,
  } = data;

  const onCheckedChange = () => {
    setData({ ...data, isChecked: !isChecked });
  };

  const onEditButtonClick = () => {
    navigate(`/documents/${data.id}`);
  };

  return (
    <tr className="border-y border-[#DCDCDC]">
      <td>
        <Checkbox checked={isChecked} setChecked={onCheckedChange} />
      </td>
      <td className="text-left text-xs sm:text-sm">{documentName}</td>
      <td className="text-xs sm:text-sm">{version}</td>
      <td className="text-xs sm:text-sm">{transcription}</td>
      <td className="text-xs sm:text-sm">{topic}</td>
      <td className="text-xs sm:text-sm">{summary}</td>
      <td className="text-xs sm:text-sm">{tags.join(",")}</td>
      <td className="text-right">
        <EditButton onClick={onEditButtonClick} />
      </td>
      <td>
        <Button
          className="mx-4 h-[40px] rounded-3xl bg-[#298F6D] px-4 text-sm font-bold text-white hover:bg-green-700"
          label={"Approve"}
        />
      </td>
    </tr>
  );
};

export default TableRow;
