import { createFileRoute } from "@tanstack/react-router";
// import { Card, CardContent } from "@/components/ui/card";
import { SectionCards } from "@/components/ui/section-cards";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardHome,
});

function DashboardHome() {
  return (
    <div>
      <SectionCards />
    </div>
  );
}
