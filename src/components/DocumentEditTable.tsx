const DocumentEditTable = () => {
  return (
    <div className="w-full overflow-x-auto">
      <div className="overflow-hidden rounded-2xl border border-[#DCDCDC]">
        <table className="min-w-full text-left">
          <thead>
            <tr>
              <th className="w-[10%] bg-black px-4 py-2 font-normal text-white">
                Document Name
              </th>
              <th className="px-4">Blocked</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-t border-[#DCDCDC]">
              <td className="w-[20%] bg-black px-4 py-2 text-white">Version</td>
              <td className="px-4">
                Automatically incremented, once the user presses the button
              </td>
            </tr>
            <tr className="border-b border-t border-[#DCDCDC]">
              <td className="w-[20%] bg-black px-4 py-2 text-white">
                Transcript
              </td>
              <td className="px-4">Blocked</td>
            </tr>
            <tr className="border-b border-t border-[#DCDCDC]">
              <td className="w-[20%] bg-black px-4 py-2 text-white">Topic</td>
              <td className="px-4">-</td>
            </tr>
            <tr className="border-b border-t border-[#DCDCDC]">
              <td className="w-[20%] bg-black px-4 py-2 text-white">Summary</td>
              <td className="px-4">-</td>
            </tr>
            <tr className="border-b border-t border-[#DCDCDC]">
              <td className="w-[20%] bg-black px-4 py-2 text-white">Tags</td>
              <td className="px-4">-</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DocumentEditTable;
