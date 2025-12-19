"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Payment } from "./table/columns";

type Props = {
  member: Payment | null;
  onClose: () => void;
};

export function EditMemberModal({ member, onClose }: Props) {
  if (!member) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <Card className="w-full max-w-md">
        <CardHeader>Edit Member</CardHeader>

        <CardContent className="space-y-4">
          <Input defaultValue={member.name} placeholder="Name" />
          <Input defaultValue={member.email} placeholder="Email" />

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button>Save</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
