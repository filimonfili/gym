import FormTanstackInput from "@/components/form/change-form";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard/account")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="h-screen flex justify-center items-center">
      <FormTanstackInput />
    </main>
  );
}
