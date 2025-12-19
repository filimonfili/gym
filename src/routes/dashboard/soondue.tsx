import { columns, Payment } from "../../components/table/columns";
import { DataTable } from "../../components/table/data-table";
import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/dashboard/soondue")({
  component: DemoPage,
});
async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      name: "filimon",
      amount: 100,
      Payments: "soon due",
      status: "soon blocked",
      email: "m@example.com",
    },
    {
      id: "728ed521",
      name: "abrham",
      amount: 200,
      Payments: "past due",
      status: "blocked",
      email: "a@example.com",
    },

    {
      id: "728ed522",
      name: "samson",
      amount: 300,
      Payments: "past due",
      status: "blocked",
      email: "b@example.com",
    },
    {
      id: "728ed523",
      name: "kibrom",
      amount: 400,
      Payments: "safe",
      status: "active",
      email: "c@example.com",
    },
    {
      id: "728ed524",
      name: "yohannes",
      amount: 500,
      Payments: "soon due",
      status: "soon blocked",
      email: "d@example.com",
    },
    {
      id: "728ed525",
      name: "dawit",
      amount: 500,
      Payments: "past due",
      status: "blocked",
      email: "d@example.com",
    },
    {
      id: "728ed526",
      name: "haben",
      amount: 500,
      Payments: "soon due",
      status: "soon blocked",
      email: "d@example.com",
    },
    {
      id: "728ed527",
      name: "hagere",
      amount: 500,
      Payments: "past due",
      status: "blocked",
      email: "d@example.com",
    },
    {
      id: "728ed528",
      name: "abel",
      amount: 500,
      Payments: "safe",
      status: "active",
      email: "d@example.com",
    },
    {
      id: "728ed529",
      name: "teshome",
      amount: 500,
      Payments: "safe",
      status: "active",
      email: "d@example.com",
    },
    {
      id: "728ed5210",
      name: "belay",
      amount: 500,
      Payments: "past due",
      status: "blocked",
      email: "d@example.com",
    },
  ];
}

export default async function DemoPage() {
  const data = await getData();
  const soonDueOnly = data.filter((member) => member.Payments === "soon due");

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={soonDueOnly} />
    </div>
  );
}
