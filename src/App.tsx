import './App.css';
import { useState } from "react";
import { InputField } from './components/InputField/InputField';
import { DataTable } from './components/DataField/DataTable';

export default function App() {
  // 1. Define as colunas
  const columns = [
    { key: "name", title: "Name", dataIndex: "name", sortable: true },
    { key: "age", title: "Age", dataIndex: "age", sortable: true },
    { key: "email", title: "Email", dataIndex: "email" },
  ];

  // 2. Define os dados (linhas)
  const data = [
    { name: "Alice", age: 25, email: "alice@example.com" },
    { name: "Bob", age: 30, email: "bob@example.com" },
    { name: "Charlie", age: 28, email: "charlie@example.com" },
  ];

  // 3. Estado para linhas selecionadas
  const [selectedRows, setSelectedRows] = useState<typeof data>([]);

  return (
    <>
      <h1 className="text-6xl font-bold text-blue-600">
        Home Component
      </h1>
      <InputField />
      

      <DataTable
        data={data}
        columns={columns}
        loading={false} // pode trocar para true para ver "Loading..."
        selectable // ativa checkboxes
        onRowSelect={(rows) => setSelectedRows(rows)} // callback ao selecionar
      />

      {/* <div className="mt-4">
        <h2 className="font-semibold">Selected Rows:</h2>
        <pre className="bg-gray-100 p-2 rounded">
          {JSON.stringify(selectedRows, null, 2)}
        </pre>
      </div> */}
    </>
  );
}

