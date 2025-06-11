import Checkbox from "./Checkbox";
import DocumentData from "../models/DocumentData";
import EditButton from "../components/EditButton";

interface TableRowProps {
  data: DocumentData;
  setData: (newData: DocumentData) => void;
}

const TableRow = ({ data, setData }: TableRowProps) => {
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

  return (
    <tr className="border-t border-b border-[#DCDCDC]">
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
        <EditButton />
      </td>
      <td>
        <button className="bg-[#298F6D] hover:bg-green-700 text-white font-bold h-[40px] px-4 mx-4 rounded-[60px]">
          Approve
        </button>
      </td>
    </tr>
  );
};

export default TableRow;
