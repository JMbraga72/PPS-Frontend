import { useNavigate, useParams } from "react-router-dom";
import Logo2gthr from "../components/Logo2gthr";
import DocumentEditTable from "../components/DocumentEditTable";

const DocumentsDetailsPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const onBackClick = () => {
    navigate(-1);
  };

  const onSaveClick = () => {};

  return (
    <>
      <Logo2gthr />
      {id && (
        <>
          <DocumentEditTable id={id} />
          <div className="mt-2 flex justify-end">
            <button
              className="mx-2 rounded-3xl bg-black px-4 py-2 text-white hover:font-bold"
              onClick={onBackClick}
            >
              Cancel
            </button>
            <button
              className="mx-2 rounded-3xl bg-[#298F6D] px-4 py-2 text-white hover:bg-green-700 hover:font-bold"
              onClick={onSaveClick}
            >
              Save
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default DocumentsDetailsPage;
