"use client";

import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function AddGymMemberForm() {
  const [profilePic, setProfilePic] = useState<File | null>(null);

  const form = useForm({
    defaultValues: {
      phone: "",
      membership: "monthly",
      amount: "",
    },
    onSubmit: async ({ value }) => {
      const payload = {
        ...value,
        amount: Number(value.amount),
        profilePic,
      };

      console.log(payload);

      toast("Member added (prototype)", {
        position: "bottom-right",
      });

      setTimeout(() => {
        window.location.reload();
      }, 1200);
    },
  });

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Add Gym Member</CardTitle>
        <CardDescription>
          Fill all the necessary member information
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          id="add-member-form"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
          className="space-y-4"
        >
          <FieldGroup>
            {/* Phone */}
            <form.Field name="phone">
              {(field) => (
                <Field>
                  <FieldLabel>Phone Number</FieldLabel>
                  <Input
                    required
                    placeholder="+251 9XX XXX XXX"
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </Field>
              )}
            </form.Field>

            {/* Membership */}
            <form.Field name="membership">
              {(field) => (
                <Field>
                  <FieldLabel>Membership Type</FieldLabel>
                  <RadioGroup
                    required
                    value={field.state.value}
                    onValueChange={field.handleChange}
                    className="flex flex-wrap gap-4"
                  >
                    {["daily", "monthly", "quarterly", "annual", "premium"].map(
                      (type) => (
                        <div key={type} className="flex items-center gap-2">
                          <RadioGroupItem value={type} id={type} />
                          <label htmlFor={type} className="capitalize text-sm">
                            {type}
                          </label>
                        </div>
                      )
                    )}
                  </RadioGroup>
                </Field>
              )}
            </form.Field>

            {/* Profile Picture */}
            <Field>
              <FieldLabel>Face Scan</FieldLabel>
              <Input
                type="file"
                accept="image/*"
                required
                onChange={(e) => setProfilePic(e.target.files?.[0] ?? null)}
              />
            </Field>

            {/* Amount */}
            <form.Field name="amount">
              {(field) => (
                <Field>
                  <FieldLabel>Amount (ETB)</FieldLabel>
                  <Input
                    required
                    type="number"
                    placeholder="1500"
                    min={1}
                    value={field.state.value}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </Field>
              )}
            </form.Field>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => {
            form.reset();
            setProfilePic(null);
          }}
        >
          Reset
        </Button>
        <Button type="submit" form="add-member-form">
          Save
        </Button>
      </CardFooter>
    </Card>
  );
}
