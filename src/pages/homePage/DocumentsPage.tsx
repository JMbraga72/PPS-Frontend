import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "../../common/Button";
import Logo2gthr from "../../common/Logo2gthr";
import {
  DocumentsState,
  updateAllDocuments,
} from "../../redux/slices/documentsSlice";
import Modal from "../../common/Modal";
import { DocumentFilters } from "../../models/DocumentFilters";
import TableFilters from "./components/TableFilters";
import DocumentTable from "./components/DocumentTable";
import ApproveAllDocumentsModal from "../../components/modal/ApproveAllDocumentsModal";
import {
  APPROVED_DOCUMENT,
  NOT_APPROVED_DOCUMENT,
} from "../../models/DocumentApprove";
import { toast } from "react-toastify";
import {
  ALL_DOCUMENTS_HAVE_BEEN_APPROVED_SUCCESS_MESSAGE,
  DOCUMENT_ALREADY_BEEN_APPROVED_WARN_MESSAGE,
} from "../../messages/toast-messages";

const enabledClassName =
  "mx-4 rounded-3xl w-[100px] bg-[#298F6D] px-4 py-2 text-white hover:bg-green-700 hover:font-bold";
const disabledClassName =
  "mx-4 rounded-3xl w-[100px] bg-[#6C6C6C] px-4 py-2 text-white cursor-not-allowed";

const options = [
  DocumentFilters.All,
  DocumentFilters.APPROVED,
  DocumentFilters.NOT_APPROVED,
];

const DocumentsPage = () => {
  const dispatch = useDispatch();

  const [showModal, setShowModal] = useState(false);
  const documents = useSelector((state: DocumentsState) => state.documents);

  const [currentFilter, setCurrentFilter] = useState(options[0]);

  const onApproveClick = () => {
    setShowModal(true);
  };

  const onCancelClick = () => {
    setShowModal(false);
  };

  const onConfirmClick = () => {
    const anyDocumentToApprove = documents.some(
      (d) => d.isChecked && d.isApproved === NOT_APPROVED_DOCUMENT,
    );

    if (!anyDocumentToApprove) {
      toast.warn(DOCUMENT_ALREADY_BEEN_APPROVED_WARN_MESSAGE);
      return;
    }

    const docs = documents.map((d) => {
      if (d.isChecked) {
        return { ...d, isApproved: APPROVED_DOCUMENT };
      }

      return d;
    });

    dispatch(updateAllDocuments(docs));

    toast.success(ALL_DOCUMENTS_HAVE_BEEN_APPROVED_SUCCESS_MESSAGE);
  };

  const enabled: boolean = documents.some((d) => d.isChecked);

  return (
    <div className="flex flex-col">
      <Logo2gthr />

      <div className="flex justify-between">
        <TableFilters
          currentFilter={currentFilter}
          setCurrentFilter={setCurrentFilter}
        />

        <div className="flex justify-end">
          <Button
            className={enabled ? enabledClassName : disabledClassName}
            label={"Approve"}
            onClick={onApproveClick}
          />
        </div>
      </div>

      <DocumentTable currentFilter={currentFilter} />

      {showModal && (
        <ApproveAllDocumentsModal
          onConfirmClick={onConfirmClick}
          onCancelClick={onCancelClick}
        />
      )}
    </div>
  );
};

export default DocumentsPage;
