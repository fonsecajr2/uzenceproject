import type { Meta, StoryObj } from "@storybook/react-vite";
import { DataTable } from "./DataTable";

const meta: Meta<typeof DataTable<any>> = {
  title: "Components/DataTable",
  component: DataTable,
};
export default meta;

type Story = StoryObj<typeof DataTable<any>>;

const columns = [
  { key: "name", title: "Name", dataIndex: "name" },
  { key: "age", title: "Age", dataIndex: "age" },
];

const data = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
];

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
