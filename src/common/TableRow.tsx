import Checkbox from "./Checkbox";
import DocumentData from "../models/DocumentData";
import EditButton from "../components/EditButton";
import { useNavigate } from "react-router-dom";
import Button from "./Button";
import { useState } from "react";
import Modal from "./Modal";
import { APPROVED_DOCUMENT } from "../models/DocumentApprove";

interface TableRowProps {
  data: DocumentData;
  setData: (newData: DocumentData) => void;
}

const TableRow = ({ data, setData }: TableRowProps) => {
  const [showModal, setShowModal] = useState(false);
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

  const isApproved: boolean = data.isApproved === APPROVED_DOCUMENT;

  const onCheckedChange = () => {
    setData({ ...data, isChecked: !isChecked });
  };

  const onEditButtonClick = () => {
    navigate(`/documents/${data.id}`);
  };

  const hideModal = () => {
    setShowModal(false);
  };

  const openModal = () => {
    setShowModal(true);
  };

  const onConfirmClick = () => {
    // Call Approve API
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
        {isApproved && (
          <Button
            className="mx-4 h-[40px] w-[100px] cursor-not-allowed rounded-3xl bg-[#0B4632] px-4 text-sm font-bold text-white"
            label="Approved"
          />
        )}
        {!isApproved && (
          <Button
            className="mx-4 h-[40px] w-[100px] rounded-3xl bg-[#298F6D] px-4 text-sm font-bold text-white hover:bg-green-700"
            label={"Approve"}
            onClick={openModal}
          />
        )}
      </td>

      {showModal && (
        <Modal onCancelClick={hideModal} onConfirmClick={onConfirmClick}>
          Are you sure you want to approve the document{" "}
          <strong>{documentName}</strong>?
        </Modal>
      )}
    </tr>
  );
};

export default TableRow;
