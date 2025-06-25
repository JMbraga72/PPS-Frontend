import Checkbox from "./Checkbox";
import DocumentData from "../models/DocumentData";
import EditButton from "../components/EditButton";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Modal from "./Modal";
import { APPROVED_DOCUMENT } from "../models/DocumentApprove";
import { useDispatch } from "react-redux";
import { updateDocument } from "../redux/slices/documentsSlice";
import ApproveButton from "../components/ApproveButton";
import ApprovedButton from "../components/ApprovedButton";
import Button from "./Button";

interface TableRowProps {
  data: DocumentData;
  setData: (newData: DocumentData) => void;
}

const TableRow = ({ data, setData }: TableRowProps) => {
  const dispatch = useDispatch();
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
    const newDocument: DocumentData = {
      ...data,
      isApproved: APPROVED_DOCUMENT,
    };

    dispatch(updateDocument(newDocument));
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
      <td className="text-xs sm:text-sm">
        {tags.map((tag) => tag.name).join(", ")}
      </td>
      <td className="text-right">
        <EditButton onClick={onEditButtonClick} />
      </td>
      <td>
        {isApproved && <ApprovedButton className="mx-4" />}
        {!isApproved && <ApproveButton className="mx-4" onClick={openModal} />}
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
