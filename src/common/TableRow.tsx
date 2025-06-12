import Checkbox from "./Checkbox";
import DocumentData from "../models/DocumentData";
import EditButton from "../components/EditButton";
import { useNavigate } from "react-router-dom";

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
    <tr className="border-b border-t border-[#DCDCDC]">
      <td>
        <Checkbox checked={isChecked} setChecked={onCheckedChange} />
      </td>
      <td className="text-left">{documentName}</td>
      <td>{version}</td>
      <td>{transcription}</td>
      <td>{topic}</td>
      <td>{summary}</td>
      <td>{tags.join(",")}</td>
      <td className="text-right">
        <EditButton onClick={onEditButtonClick} />
      </td>
      <td>
        <button className="mx-4 h-[40px] rounded-3xl bg-[#298F6D] px-4 font-bold text-white hover:bg-green-700">
          Approve
        </button>
      </td>
    </tr>
  );
};

export default TableRow;
