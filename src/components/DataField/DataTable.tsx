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

  if (loading) return <p>Loading...</p>;
  if (data.length === 0) return <p>No data available</p>;

  return (
    <table className="min-w-full border">
      <thead>
        <tr>
          {selectable && <th />}
          {columns.map((col) => (
            <th key={col.key} className="border px-2 py-1">{col.title}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i} className="border">
            {selectable && (
              <td>
                <input
                  type="checkbox"
                  checked={selected.includes(row)}
                  onChange={() => toggleRow(row)}
                />
              </td>
            )}
            {columns.map((col) => (
              <td key={col.key} className="border px-2 py-1">
                {String(row[col.dataIndex])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
