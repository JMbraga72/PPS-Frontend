import { useEffect, useState } from "react";
import Checkbox from "./Checkbox";
import DocumentData from "../models/DocumentData";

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
      <td>{documentName}</td>
      <td>{version}</td>
      <td>{transcription}</td>
      <td>{topic}</td>
      <td>{summary}</td>
      <td>{tags.join(",")}</td>
    </tr>
  );
};

export default TableRow;
