import { useState } from "react";

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export function DataTable<T>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [selected, setSelected] = useState<T[]>([]);

  const toggleRow = (row: T) => {
    let newSelection: T[];
    if (selected.includes(row)) {
      newSelection = selected.filter((r) => r !== row);
    } else {
      newSelection = [...selected, row];
    }
    setSelected(newSelection);
    onRowSelect?.(newSelection);
  };

  if (loading)
    return (
      <p className="text-center text-gray-500 py-4 animate-pulse">
        Loading...
      </p>
    );

  if (data.length === 0)
    return <p className="text-center text-gray-400 py-4">No data available</p>;

  return (
    <div className="overflow-x-auto rounded-lg shadow-md border border-gray-200">
      <table className="min-w-full border-collapse text-sm">
        <thead>
          <tr className="bg-indigo-500 text-white text-left">
            {selectable && <th className="px-3 py-2 w-10"></th>}
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-3 py-2 font-semibold border-b border-indigo-400"
              >
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              className="hover:bg-indigo-50 even:bg-gray-50 transition-colors"
            >
              {selectable && (
                <td className="px-3 py-2 text-center">
                  <input
                    type="checkbox"
                    checked={selected.includes(row)}
                    onChange={() => toggleRow(row)}
                    className="accent-indigo-500"
                  />
                </td>
              )}
              {columns.map((col) => (
                <td
                  key={col.key}
                  className="px-3 py-2 border-t border-gray-200 text-gray-700"
                >
                  {String(row[col.dataIndex])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
  