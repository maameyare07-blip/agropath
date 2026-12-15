import { localizedError } from "@/lib/siteText";
import { useLang, useText } from "@/lib/farmerI18n";
import { useEffect, useState } from "react";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { Leaf, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import Wordmark from "@/components/Wordmark";
import Seo from "@/components/Seo";

const AdminLogin = () => {
  const { lang } = useLang();
  const tr = useText();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Only same-origin relative paths are honoured as a post-login destination.
  const rawNext = params.get("next");
  const next = rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//") && !rawNext.includes("\\") ? rawNext : "/admin/subscribers";

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate(next, { replace: true });
    });
  }, [navigate, next]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      toast({ title: tr("Login failed"), description: localizedError(error.message, lang), variant: "destructive" });
      return;
    }
    navigate(next, { replace: true });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Seo title="Admin Login | AgroPath" description="Administrator sign-in." path="/admin/login" noindex />
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 justify-center mb-8">
          <Leaf className="w-7 h-7 text-primary" />
          <Wordmark className="font-heading font-bold text-xl" />
        </Link>

        <div className="bg-card border border-border rounded-2xl shadow-sm p-8">
          <h1 className="font-heading text-2xl font-bold text-foreground mb-2">{tr("Admin Login")}</h1>
          <p className="text-sm text-muted-foreground mb-6">{tr("Sign in to manage subscribers, testimonials and published content.")}</p>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email">{tr("Email")}</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-2"
                autoComplete="email"
              />
            </div>
            <div>
              <Label htmlFor="password">{tr("Password")}</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-2"
                autoComplete="current-password"
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : tr("Sign in")}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
