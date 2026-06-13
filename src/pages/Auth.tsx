import { Sparkle, Lock, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { toast } from "sonner";

export default function Auth() {
  const navigate = useNavigate();
  const [twoFA, setTwoFA] = useState(false);
  const [email, setEmail] = useState("admin@postora.io");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return toast.error("Enter a valid email");
    if (password.length < 6) return toast.error("Password must be at least 6 characters");
    if (twoFA && code.length !== 6) return toast.error("Enter the 6-digit code");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Welcome back, Admin");
      navigate("/");
    }, 700);
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-soft px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-primary shadow-elegant">
            <Sparkle className="h-5 w-5 text-primary-foreground" fill="currentColor" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-bold tracking-tight">Postora</span>
            <span className="text-[10px] text-muted-foreground">Admin Console</span>
          </div>
        </div>

        <Card className="rounded-2xl border-border/70 bg-card p-8 shadow-elegant">
          <div className="mb-6 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
              <Lock className="h-4 w-4 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight">Admin sign in</h1>
              <p className="text-xs text-muted-foreground">Restricted access. Authorized operators only.</p>
            </div>
          </div>

          <form className="space-y-4" onSubmit={submit}>
            <div>
              <Label className="text-xs font-medium">Email</Label>
              <Input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" placeholder="admin@postora.io" className="mt-1.5 h-10 rounded-xl" autoComplete="email" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <Label className="text-xs font-medium">Password</Label>
                <button type="button" onClick={() => toast.info("Reset link sent to your email")} className="text-[11px] text-primary hover:underline">Forgot?</button>
              </div>
              <Input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" placeholder="••••••••" className="mt-1.5 h-10 rounded-xl" autoComplete="current-password" />
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-3 py-2.5">
              <Checkbox id="2fa" checked={twoFA} onCheckedChange={(v) => setTwoFA(!!v)} />
              <label htmlFor="2fa" className="flex flex-1 cursor-pointer items-center gap-1.5 text-xs font-medium">
                <ShieldCheck className="h-3.5 w-3.5 text-secondary" /> Use two-factor code
              </label>
            </div>

            {twoFA && (
              <div>
                <Label className="text-xs font-medium">6-digit code</Label>
                <Input value={code} onChange={(e)=>setCode(e.target.value.replace(/\D/g,"").slice(0,6))} inputMode="numeric" maxLength={6} placeholder="123456" className="mt-1.5 h-10 rounded-xl tracking-[0.4em] text-center" />
              </div>
            )}

            <Button type="submit" disabled={loading} className="h-11 w-full rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant transition-smooth hover:opacity-90">
              {loading ? "Signing in…" : "Sign in to console"}
            </Button>
          </form>
        </Card>

        <p className="mt-6 text-center text-[11px] text-muted-foreground">
          Postora is an internal tool. Account requests handled by your workspace owner.
        </p>
      </div>
    </div>
  );
}
