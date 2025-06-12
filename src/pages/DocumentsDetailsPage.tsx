import { useNavigate, useParams } from "react-router-dom";
import Logo2gthr from "../components/Logo2gthr";
import DocumentEditTable from "../components/DocumentEditTable";

const DocumentsDetailsPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const onBackClick = () => {
    navigate(-1);
  };

  return (
    <>
      <Logo2gthr />
      <DocumentEditTable />
      <div className="mt-2 flex justify-end">
        <button
          className="mx-2 rounded-3xl bg-black px-4 text-white hover:font-bold"
          onClick={onBackClick}
        >
          Cancel
        </button>
        <button className="mx-2 rounded-3xl bg-[#298F6D] px-4 text-white hover:bg-green-700 hover:font-bold">
          Save
        </button>
      </div>
    </>
  );
};

export default DocumentsDetailsPage;
