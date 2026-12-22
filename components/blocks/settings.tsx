"use client";

import { useId, useState } from "react";
import { workspaceNav } from "@/components/blocks/workspace-nav";
import { AppShell } from "@/components/ui/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Segmented } from "@/components/ui/choice";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { Select } from "@/components/ui/select";
import { SortableList } from "@/components/ui/sortable-list";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/toast";
import { useConfirm } from "@/components/ui/use-confirm";

function Row({ title, hint, children }: { title: string; hint?: string; children: (ids: { labelledby: string }) => React.ReactNode }) {
  const id = useId();
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3.5">
      <div className="min-w-[180px] flex-1">
        <p id={id} className="text-[14px] font-medium">
          {title}
        </p>
        {hint && <p className="text-[13px] text-ink-3">{hint}</p>}
      </div>
      {children({ labelledby: id })}
    </div>
  );
}

const SAVED = { name: "Asha Raman", email: "asha@example.com" };

export default function Settings() {
  const [saved, setSaved] = useState(SAVED);
  const [profile, setProfile] = useState(SAVED);
  const [week, setWeek] = useState("mon");
  const [zone, setZone] = useState("Asia/Kolkata");
  const [cards, setCards] = useState(["Your day", "Jump back in", "Journal", "Up next"]);
  const [email, setEmail] = useState({ tasks: true, summary: false, news: false });
  const { ask, dialog } = useConfirm();
  const dirty = profile.name !== saved.name || profile.email !== saved.email;
  const badName = !profile.name.trim();
  const badEmail = !/^\S+@\S+\.\S+$/.test(profile.email);

  return (
    <AppShell brand="Workspace" nav={workspaceNav} current="/view/settings" width="workspace">
      <div className="mx-auto max-w-[760px]">
        <PageHeader title="Settings" />
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="home">Home and dates</TabsTrigger>
            <TabsTrigger value="email">Email</TabsTrigger>
          </TabsList>

          <TabsContent value="account" className="flex flex-col gap-[18px] pt-6">
            <Card>
              <form
                noValidate
                className="flex flex-col gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (badName || badEmail) return;
                  setSaved(profile);
                  toast.success("Saved.");
                }}
              >
                <div className="flex items-center gap-3">
                  <Avatar name={profile.name || "?"} size="lg" />
                  <p className="text-[13px] text-ink-3">This is how people you share with see you.</p>
                </div>
                <Field label="Name" error={badName ? "Enter your name." : undefined}>
                  <Input autoComplete="name" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
                </Field>
                <Field label="Email" error={badEmail ? "Enter an email address, like asha@example.com." : undefined}>
                  <Input type="email" autoComplete="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
                </Field>
                <div className="flex justify-end gap-2">
                  {dirty && (
                    <Button variant="ghost" onClick={() => setProfile(saved)}>
                      Undo changes
                    </Button>
                  )}
                  <Button type="submit" disabled={!dirty}>
                    Save
                  </Button>
                </div>
              </form>
            </Card>
            <Card className="py-1.5">
              <Row title="Delete account" hint="Removes your notes, tasks and journal for good.">
                {() => (
                  <Button
                    variant="outline"
                    className="text-critical"
                    onClick={async () => {
                      if (await ask({ title: "Delete your account?", description: "Everything in it is removed. This can’t be undone.", confirmLabel: "Delete account", tone: "destructive" })) toast("This is a sample, so nothing was deleted.");
                    }}
                  >
                    Delete account
                  </Button>
                )}
              </Row>
            </Card>
          </TabsContent>

          <TabsContent value="home" className="flex flex-col gap-[18px] pt-6">
            <Card className="divide-y divide-line py-1.5">
              <Row title="Week starts on">
                {() => (
                  <Segmented
                    aria-label="Week starts on"
                    value={week}
                    onValueChange={setWeek}
                    options={[
                      { value: "mon", label: "Monday" },
                      { value: "sun", label: "Sunday" },
                    ]}
                  />
                )}
              </Row>
              <Row title="Time zone" hint="Reminders arrive at this time.">
                {() => (
                  <div className="w-full sm:w-[220px]">
                    <Select
                      aria-label="Time zone"
                      value={zone}
                      onValueChange={setZone}
                      options={[
                        { value: "Asia/Kolkata", label: "India" },
                        { value: "Asia/Dubai", label: "Dubai" },
                        { value: "Asia/Singapore", label: "Singapore" },
                        { value: "Europe/London", label: "London" },
                      ]}
                    />
                  </div>
                )}
              </Row>
            </Card>
            <Card>
              <h2 className="text-[14px] font-medium">Cards on Home</h2>
              <p className="mb-2 text-[13px] text-ink-3">Drag them into the order you want.</p>
              <SortableList items={cards} getId={(c) => c} getLabel={(c) => c} onReorder={setCards}>
                {(card) => <p className="py-2 text-[14px]">{card}</p>}
              </SortableList>
            </Card>
          </TabsContent>

          <TabsContent value="email" className="pt-6">
            <Card className="divide-y divide-line py-1.5">
              {(
                [
                  ["tasks", "Task reminders", "On the morning a task is due."],
                  ["summary", "Weekly summary", "What you finished, every Sunday evening."],
                  ["news", "What is new", "A few times a year."],
                ] as const
              ).map(([key, title, hint]) => (
                <Row key={key} title={title} hint={hint}>
                  {({ labelledby }) => <Switch aria-labelledby={labelledby} checked={email[key]} onCheckedChange={(on) => setEmail({ ...email, [key]: on })} />}
                </Row>
              ))}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      {dialog}
    </AppShell>
  );
}
