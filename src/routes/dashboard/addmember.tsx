import FormTanstackInput from "@/components/form/add-form";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/addmember")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex ml-70 ">
      <FormTanstackInput />
    </div>
  );
}
