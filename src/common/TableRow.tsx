import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Checkbox from "./Checkbox";
import DocumentData from "../models/DocumentData";
import EditButton from "../components/buttons/EditButton";
import { APPROVED_DOCUMENT } from "../models/DocumentApprove";
import ApproveButton from "../components/buttons/ApproveButton";
import ApprovedButton from "../components/buttons/ApprovedButton";
import ApproveDocumentModal from "../components/modal/ApproveDocumentModal";
import { toast } from "react-toastify";
import { DOCUMENT_HAS_BEEN_APPROVED_SUCCESS_MESSAGE } from "../messages/toast-messages";
import { updateDocument } from "../redux/slices/documentsSlice";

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
    document_name: documentName,
    document_information: documentInformation,
    version,
    topic,
    summarization,
    tags,
    status,
  } = data;

  const summary =
    summarization.length <= 100
      ? summarization
      : summarization.substring(0, 100) + "...";

  const docInfo =
    documentInformation.length <= 100
      ? documentInformation
      : documentInformation.substring(0, 100) + "...";

  const isApproved: boolean = status === APPROVED_DOCUMENT;

  const onCheckedChange = () => {
    setData({ ...data, isChecked: !isChecked });
  };

  const onEditButtonClick = () => {
    navigate(
      `/documents?documentName=${documentName.replace("#", "@")}&version=${version}`,
    );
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
      status: APPROVED_DOCUMENT,
    };

    dispatch(updateDocument(newDocument));

    toast.success(DOCUMENT_HAS_BEEN_APPROVED_SUCCESS_MESSAGE);
  };

  return (
    <tr className="border border-[#DCDCDC]">
      <td>
        <Checkbox checked={isChecked} onChange={onCheckedChange} />
      </td>
      <td className="text-left text-xs sm:text-sm">{documentName}</td>
      <td className="text-xs sm:text-sm">{version}</td>
      <td className="text-xs sm:text-sm">{docInfo}</td>
      <td className="text-xs sm:text-sm">{topic}</td>
      <td className="text-xs sm:text-sm">{summary}</td>
      <td className="text-xs sm:text-sm">{tags.join(", ")}</td>
      <td className="text-right">
        <EditButton onClick={onEditButtonClick} />
      </td>
      <td>
        {isApproved && <ApprovedButton className="mx-4" />}
        {!isApproved && <ApproveButton className="mx-4" onClick={openModal} />}
      </td>

      {showModal && (
        <ApproveDocumentModal
          documentName={documentName}
          onConfirmClick={onConfirmClick}
          onCancelClick={hideModal}
        />
      )}
    </tr>
  );
};

export default TableRow;
