export default function Table({ column, data, onEdit, onDelete }) {
  return (
    <table className="min-w-full border">
      <thead>
        <tr>
          {column.map((col) => (
            <th className="px-3 py-3 m-2.5" key={col.accessor}>
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr className="hover:bg-[#8393a3]" key={row.id}>
            {column.map((column) => (
              <td className="px-3 py-3 m-2.5 border" key={column.accessor}>
                {column.isAction ? (
                  <div className="px-2 flex gap-2">
                    <button
                      className="px-2 py-1 bg-yellow-400 rounded hover:bg-yellow-500"
                      onClick={() => {
                        onEdit(row);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      onClick={() => {
                        onDelete(row.id);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                ) : (
                  row[column.accessor]
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
