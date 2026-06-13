import { useEffect, useState } from "react";
import { User, Moon, Bell, ShieldCheck, KeyRound } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { PageHeader } from "@/components/layout/PageHeader";
import { toast } from "sonner";

export default function Settings() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("postora-theme") === "dark";
  });
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  const toggleDark = (v: boolean) => {
    setDark(v);
    localStorage.setItem("postora-theme", v ? "dark" : "light");
    toast.success(v ? "Dark mode on" : "Light mode on");
  };
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Settings" subtitle="Admin profile, security and preferences." />
      <div className="space-y-6">
        <Card className="rounded-2xl border-border/70 p-6 shadow-card">
          <SectionHead icon={User} title="Admin profile" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div><Label className="text-xs font-medium">Full name</Label><Input defaultValue="Aanya Rao" className="mt-1.5 h-10 rounded-xl" /></div>
            <div><Label className="text-xs font-medium">Email</Label><Input defaultValue="admin@postora.io" className="mt-1.5 h-10 rounded-xl" /></div>
          </div>
          <Button onClick={() => toast.success("Profile saved")} className="mt-5 h-10 rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant hover:opacity-90">Save profile</Button>
        </Card>
        <Card className="rounded-2xl border-border/70 p-6 shadow-card">
          <SectionHead icon={ShieldCheck} title="Security" />
          <Row title="Two-factor auth" description="Require 6-digit code at sign in."><Switch defaultChecked /></Row>
          <div className="my-3 h-px bg-border" />
          <Row title="Session timeout" description="Auto sign-out after 1 hour of inactivity."><Switch defaultChecked /></Row>
          <div className="my-3 h-px bg-border" />
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">API keys</p><p className="text-xs text-muted-foreground">Personal access tokens for integrations.</p></div>
            <Button onClick={() => toast.success("New token generated")} variant="outline" size="sm" className="rounded-lg"><KeyRound className="mr-1.5 h-3.5 w-3.5" /> New token</Button>
          </div>
        </Card>
        <Card className="rounded-2xl border-border/70 p-6 shadow-card">
          <SectionHead icon={Moon} title="Appearance" />
          <Row title="Dark mode" description="Easier on the eyes after sundown."><Switch checked={dark} onCheckedChange={toggleDark} /></Row>
        </Card>
        <Card className="rounded-2xl border-border/70 p-6 shadow-card">
          <SectionHead icon={Bell} title="Notifications" />
          <Row title="Post performance digest" description="Weekly email with your top posts."><Switch defaultChecked /></Row>
          <div className="my-3 h-px bg-border" />
          <Row title="AI suggestions" description="Get nudges when fresh ideas are ready."><Switch defaultChecked /></Row>
        </Card>
      </div>
    </div>
  );
}

function SectionHead({ icon: Icon, title }: { icon: any; title: string }) {
  return (<div className="mb-5 flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent"><Icon className="h-4 w-4 text-accent-foreground" /></div><h3 className="text-base font-semibold">{title}</h3></div>);
}
function Row({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (<div className="flex items-center justify-between"><div><p className="text-sm font-medium">{title}</p><p className="text-xs text-muted-foreground">{description}</p></div>{children}</div>);
}
