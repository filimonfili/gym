import { columns, Payment } from "../../components/table/columns";
import { DataTable } from "../../components/table/data-table";
import { createFileRoute } from "@tanstack/react-router";
import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/table")({
  component: DemoPage,
});
async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      name: "filimon",
      amount: 100,
      status: "soon blocked",
      phone: "0923677278",
      membership: "monthly",
      profileImage:
        "https://media.istockphoto.com/id/1437816897/photo/business-woman-manager-or-human-resources-portrait-for-career-success-company-we-are-hiring.jpg?s=612x612&w=0&k=20&c=tyLvtzutRh22j9GqSGI33Z4HpIwv9vL_MZw_xOE19NQ=",
      date: "2025-12-01T10:30:00Z",
    },
    {
      id: "728ed521",
      name: "abrham",
      amount: 200,
      status: "blocked",
      phone: "0923677279",
      membership: "annual",
      profileImage:
        "https://img.freepik.com/free-photo/serious-young-african-man-standing-isolated_171337-9633.jpg?semt=ais_hybrid&w=740&q=80",
      date: "2025-12-02T11:15:00Z",
    },

    {
      id: "728ed522",
      name: "samson",
      amount: 300,
      status: "blocked",
      phone: "0914568987",
      membership: "premium",
      profileImage:
        "https://img.freepik.com/free-photo/african-american-man-wearing-round-glasses_273609-10068.jpg?semt=ais_hybrid&w=740&q=80",
      date: "2025-12-03T09:45:00Z",
    },
    {
      id: "728ed523",
      name: "kibrom",
      amount: 400,
      status: "active",
      phone: "0941562398",
      membership: "quarterly",
      profileImage:
        "https://img.freepik.com/free-photo/smiley-african-woman-with-golden-earrings_23-2148747979.jpg?semt=ais_hybrid&w=740&q=80",
      date: "2025-12-04T14:00:00Z",
    },
    {
      id: "728ed524",
      name: "yohannes",
      amount: 500,
      status: "soon blocked",
      phone: "0965897412",
      membership: "semi_annual",
      profileImage:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLC8V0soK7XXcr_mCk3F_tBXznh45Jk_pAWQ&s",
      date: "2025-12-05T08:20:00Z",
    },
    {
      id: "728ed525",
      name: "dawit",
      amount: 500,
      status: "blocked",
      phone: "0914635674",
      membership: "weekly",
      profileImage:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4t5jkCQyWaM-yqX-JTajIe4zcRLav8xxXfA&s",
      date: "2025-12-06T16:10:00Z",
    },
    {
      id: "728ed526",
      name: "haben",
      amount: 500,
      status: "soon blocked",
      phone: "09001400124",
      membership: "daily",
      profileImage:
        "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1LzM2Ni1tai03NzAzLWZvbi1qai5qcGc.jpg",
      date: "2025-12-07T12:00:00Z",
    },
    {
      id: "728ed527",
      name: "hagere",
      amount: 500,
      status: "blocked",
      phone: "0923677285",
      membership: "monthly",
      profileImage:
        "https://www.shutterstock.com/image-photo/head-shot-portrait-selfassured-african-260nw-2655531259.jpg",
      date: "2025-12-08T07:50:00Z",
    },
    {
      id: "728ed528",
      name: "abel",
      amount: 500,
      status: "active",
      phone: "0923677286",
      membership: "annual",
      profileImage:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbIUDA_pct4Rlq8LANnoLjtPhBK666h3Zopw&s",
      date: "2025-12-09T13:25:00Z",
    },
    {
      id: "728ed529",
      name: "teshome",
      amount: 500,
      status: "active",
      phone: "0923677287",
      membership: "premium",
      profileImage:
        "https://media.istockphoto.com/id/688958086/photo/black-and-white-portrait-of-confident-real-young-woman.jpg?s=612x612&w=0&k=20&c=4X56DP6kXaJYE_Zv28IcSvU2kzKBzziQ2wGDCu3ElRo=",
      date: "2025-12-10T18:40:00Z",
    },
    {
      id: "728ed5210",
      name: "belay",
      amount: 500,
      status: "blocked",
      phone: "0923677288",
      membership: "weekly",
      profileImage:
        "https://img.freepik.com/free-photo/close-up-upset-american-black-person_23-2148749582.jpg?semt=ais_hybrid&w=740&q=80",
      date: "2025-12-11T05:05:00Z",
    },
  ];
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div>
      {/* Header actions */}
      {/* Header actions */}
      <div className="flex justify-end">
        <div className="flex items-center gap-4">
          <p className="mb-1 font-medium">Add Member</p>

          <Link to="/dashboard/addmember">
            <Button variant="outline" size="icon" className="rounded-full">
              <PlusIcon />
            </Button>
          </Link>
        </div>
      </div>

      {/* Table */}
      <div className="container mx-auto py-10">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
}
