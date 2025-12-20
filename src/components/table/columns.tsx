"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, ArrowUpDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  // DropdownMenuLabel,
  // DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Payment = {
  id: string;
  name: string;
  amount: number;
  date: string;
  status: "blocked" | "active" | "soon blocked";
  phone: string;
  membership:
    | "daily"
    | "weekly"
    | "monthly"
    | "quarterly"
    | "semi_annual"
    | "annual"
    | "premium";
  profileImage: string;
};

export const columns: ColumnDef<Payment>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
  },
  {
    accessorKey: "profileImage",
    header: "Profile",
    cell: ({ row }) => {
      const image = row.getValue("profileImage") as string;

      return (
        <div className="flex items-center gap-2">
          <img
            src={image}
            alt="Profile"
            className="h-10 w-10 rounded-full object-cover border"
          />
        </div>
      );
    },
  },

  {
    accessorKey: "name",
    header: "Name",
    enableColumnFilter: true,
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue("name")}</div>
    ),
  },

  {
    accessorKey: "phone",
    header: ({ column }) => {
      return (
        <Button
          className="-ml-4"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Phone Number
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  },
  {
    accessorKey: "membership",
    header: "Membership",
    cell: ({ row }) => {
      const membership = row.getValue("membership") as string;

      const membershipClasses =
        membership === "premium"
          ? "bg-purple-100 text-purple-700"
          : membership === "annual"
            ? "bg-blue-100 text-blue-700"
            : membership === "monthly"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-700";

      return (
        <div
          className={`w-fit rounded-md px-2 py-1 text-xs font-medium capitalize ${membershipClasses}`}
        >
          {membership.replace("_", " ")}
        </div>
      );
    },
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-center ">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "ETB",
      }).format(amount);

      return <div className="text-center font-medium ml-">{formatted}</div>;
    },
  },
  {
    accessorKey: "date",
    header: ({ column }) => (
      <Button
        className="ml-20"
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Regestered At
        <ArrowUpDown className=" h-4 w-4" />
      </Button>
    ),
    cell: ({ row }) => {
      const date = new Date(row.getValue("date"));

      return (
        <div className="text-sm text-muted-foreground text-center">
          {date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const statusClasses =
        status === "blocked"
          ? "bg-red-700 text-white"
          : status === "soon blocked"
            ? "bg-yellow-100 text-yellow-700"
            : "bg-green-100 text-green-700";
      return (
        <div
          className={`w-fit rounded-md px-2 py-1 text-sm font-medium ${statusClasses}`}
        >
          {status}
        </div>
      );
    },
  },

  {
    id: "actions",
    cell: ({ row }) => {
      const member = row.original;

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => console.log("Edit", member)}>
              Edit
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
