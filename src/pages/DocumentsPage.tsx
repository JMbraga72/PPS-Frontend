import { useSelector } from "react-redux";
import Button from "../common/Button";
import DocumentTable from "../components/DocumentTable";
import Logo2gthr from "../components/Logo2gthr";
import { DocumentsState } from "../redux/slices/documentsSlice";

const enabledClassName =
  "mx-4 rounded-3xl bg-[#298F6D] px-4 py-2 text-white hover:bg-green-700 hover:font-bold";
const disabledClassName =
  "mx-4 rounded-3xl bg-[#6C6C6C] px-4 py-2 text-white cursor-not-allowed";

const DocumentsPage = () => {
  const documents = useSelector((state: DocumentsState) => state.documents);

  const enabled: boolean = documents.some((d) => d.isChecked);

  const onApproveClick = () => {};

  return (
    <div className="flex flex-col">
      <Logo2gthr />

      <div className="flex justify-end">
        <Button
          className={enabled ? enabledClassName : disabledClassName}
          enabled={enabled}
          label={"Approve"}
          onClick={onApproveClick}
        />
      </div>

      <DocumentTable />
    </div>
  );
};

export default DocumentsPage;
