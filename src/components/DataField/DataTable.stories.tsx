import type { Meta, StoryObj } from "@storybook/react-vite";
import { DataTable } from "./DataTable";
import type { Column } from "./DataTable";

interface Person {
  name: string;
  age: number;
}

const columns: Column<Person>[] = [
  { key: "name", title: "Name", dataIndex: "name" },
  { key: "age", title: "Age", dataIndex: "age" },
];

const data: Person[] = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
];

const meta: Meta<typeof DataTable<Person>> = {
  title: "Components/DataTable",
  component: DataTable<Person>,
  argTypes: {
    loading: { control: "boolean" },
    selectable: { control: "boolean" },
    onRowSelect: { action: "row selected" },
  },
};
export default meta;

type Story = StoryObj<typeof DataTable<Person>>;

export const Default: Story = {
  args: { data, columns },
};

export const Empty: Story = {
  args: { data: [], columns },
};

export const Loading: Story = {
  args: { data: [], columns, loading: true },
};

export const Selectable: Story = {
  args: { data, columns, selectable: true },
};
