import { useSelector } from "react-redux";
import Button from "../../common/Button";
import DocumentTable from "../../components/DocumentTable";
import Logo2gthr from "../../components/Logo2gthr";
import { DocumentsState } from "../../redux/slices/documentsSlice";
import { useState } from "react";
import Modal from "../../common/Modal";
import TableFilters from "../../components/TableFilters";
import { DocumentFilters } from "../../models/DocumentFilters";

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
    // Call Approve API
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
        <Modal onCancelClick={onCancelClick} onConfirmClick={onConfirmClick}>
          Are you sure you want to approve all selected documents?
        </Modal>
      )}
    </div>
  );
};

export default DocumentsPage;
