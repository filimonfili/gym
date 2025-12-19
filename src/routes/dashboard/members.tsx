// routes/dashboard/members.tsx
import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/dashboard/members")({
  component: Members,
});

function Members() {
  return (
    <Card>
      <CardContent>Hello this is Members</CardContent>
    </Card>
  );
}
