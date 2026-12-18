import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, KeyRound, Loader2, Mail, Trash2, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  adminListStaff,
  adminReviewWorker,
  changeStaffPassword,
  registerWorker,
  type StaffMember,
} from "@/lib/admin.functions";

type Credentials = { username: string; password: string };

export function RegisterScreen({ onBack }: { onBack: () => void }) {
  const register = useServerFn(registerWorker);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const mutation = useMutation({
    mutationFn: (values: { first_name: string; last_name: string; username: string; password: string }) =>
      register({ data: values }),
    onSuccess: (result) => {
      if (result.ok) setDone(true);
      else setError(result.message);
    },
    onError: () => setError("تعذّر إنشاء الطلب، تأكد من البيانات وحاول مجدداً."),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const f = new FormData(event.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    if (!/^[A-Za-z0-9._-]{3,40}$/.test(get("username"))) {
      setError("اسم المستخدم بالأحرف الإنجليزية والأرقام فقط (3 أحرف على الأقل).");
      return;
    }
    if (get("password").length < 8) return setError("كلمة المرور يجب أن تكون 8 أحرف على الأقل.");
    if (get("password") !== get("confirm")) return setError("كلمتا المرور غير متطابقتين.");
    mutation.mutate({
      first_name: get("first_name").trim(),
      last_name: get("last_name").trim(),
      username: get("username").trim(),
      password: get("password"),
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5 py-16">
      <form onSubmit={handleSubmit} className="w-full max-w-sm rounded-md border border-border bg-card p-7">
        <h1 className="font-display text-4xl text-primary">تسجيل عامل جديد</h1>
        {done ? (
          <>
            <p className="mt-4 text-sm text-foreground">
              تم إرسال طلبك إلى المدير. يمكنك تسجيل الدخول بعد الموافقة عليه.
            </p>
            <Button type="button" size="lg" className="mt-6 w-full" onClick={onBack}>
              العودة لتسجيل الدخول
            </Button>
          </>
        ) : (
          <>
            <p className="mt-1 text-sm text-muted-foreground">سيصل طلبك إلى المدير للموافقة.</p>
            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="first_name">الاسم الأول</Label>
                  <Input id="first_name" name="first_name" required maxLength={50} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last_name">اسم العائلة</Label>
                  <Input id="last_name" name="last_name" required maxLength={50} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg-username">اسم المستخدم</Label>
                <Input id="reg-username" name="username" required autoComplete="username" dir="ltr" maxLength={40} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg-password">كلمة المرور</Label>
                <Input id="reg-password" name="password" type="password" required autoComplete="new-password" dir="ltr" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg-confirm">تأكيد كلمة المرور</Label>
                <Input id="reg-confirm" name="confirm" type="password" required autoComplete="new-password" dir="ltr" />
              </div>
            </div>
            <Button type="submit" size="lg" className="mt-6 w-full" disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="size-4 animate-spin" /> : "إرسال طلب التسجيل"}
            </Button>
            {error ? <p role="alert" className="mt-4 text-sm text-warning">{error}</p> : null}
            <button type="button" onClick={onBack} className="mt-4 w-full text-sm text-muted-foreground underline">
              لديك حساب؟ تسجيل الدخول
            </button>
          </>
        )}
      </form>
    </div>
  );
}

export function ChangePasswordButton({ creds, onChanged }: { creds: Credentials; onChanged: (c: Credentials) => void }) {
  const change = useServerFn(changeStaffPassword);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const mutation = useMutation({
    mutationFn: (v: { password: string; new_password: string }) =>
      change({ data: { username: creds.username, ...v } }),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const f = new FormData(event.currentTarget);
    const current = String(f.get("current") ?? "");
    const next = String(f.get("next") ?? "");
    if (next.length < 8) return setMessage({ ok: false, text: "كلمة المرور الجديدة 8 أحرف على الأقل." });
    if (next !== String(f.get("confirm") ?? "")) return setMessage({ ok: false, text: "كلمتا المرور غير متطابقتين." });
    mutation.mutate(
      { password: current, new_password: next },
      {
        onSuccess: (r) => {
          if (r.ok) {
            onChanged({ username: creds.username, password: next });
            setMessage({ ok: true, text: "تم تغيير كلمة المرور بنجاح." });
          } else setMessage({ ok: false, text: "كلمة المرور الحالية غير صحيحة." });
        },
        onError: () => setMessage({ ok: false, text: "تعذّر تغيير كلمة المرور." }),
      },
    );
  }

  return (
    <>
      <Button variant="ghost" size="sm" onClick={() => { setMessage(null); setOpen(true); }}>
        <KeyRound className="size-4" aria-hidden="true" /> تغيير كلمة المرور
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent dir="rtl">
          <DialogHeader><DialogTitle>تغيير كلمة المرور</DialogTitle></DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pw-current">كلمة المرور الحالية</Label>
              <Input id="pw-current" name="current" type="password" required dir="ltr" autoComplete="current-password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pw-next">كلمة المرور الجديدة</Label>
              <Input id="pw-next" name="next" type="password" required dir="ltr" autoComplete="new-password" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pw-confirm">تأكيد كلمة المرور الجديدة</Label>
              <Input id="pw-confirm" name="confirm" type="password" required dir="ltr" autoComplete="new-password" />
            </div>
            {message ? (
              <p role="alert" className={message.ok ? "text-sm text-primary" : "text-sm text-warning"}>{message.text}</p>
            ) : null}
            <DialogFooter>
              <Button type="submit" disabled={mutation.isPending}>
                {mutation.isPending ? <Loader2 className="size-4 animate-spin" /> : "حفظ"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

function fullName(m: StaffMember) {
  return `${m.first_name} ${m.last_name}`.trim() || m.username;
}

export function StaffButtons({ creds }: { creds: Credentials }) {
  const list = useServerFn(adminListStaff);
  const review = useServerFn(adminReviewWorker);
  const queryClient = useQueryClient();
  const [panel, setPanel] = useState<"requests" | "workers" | null>(null);
  const staffQuery = useQuery({
    queryKey: ["admin", "staff"],
    queryFn: () => list({ data: creds }),
    refetchInterval: 60_000,
  });
  const mutation = useMutation({
    mutationFn: (input: { id: string; action: "approve" | "reject" | "remove" }) =>
      review({ data: { ...creds, ...input } }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin", "staff"] }),
  });

  const staff = staffQuery.data ?? [];
  const pending = staff.filter((s) => s.status === "pending");
  const workers = staff.filter((s) => s.status === "approved");
  const date = (iso: string) => new Date(iso).toLocaleDateString("ar");

  return (
    <>
      <Button variant="outline" size="icon" className="relative" aria-label="طلبات التسجيل" onClick={() => setPanel("requests")}>
        <Mail className="size-4" />
        {pending.length > 0 ? (
          <span className="absolute -top-1.5 -left-1.5 flex size-5 items-center justify-center rounded-full bg-destructive text-[11px] text-destructive-foreground">
            {pending.length}
          </span>
        ) : null}
      </Button>
      <Button variant="outline" size="icon" aria-label="فريق العمل" onClick={() => setPanel("workers")}>
        <Users className="size-4" />
      </Button>

      <Sheet open={panel !== null} onOpenChange={(o) => !o && setPanel(null)}>
        <SheetContent side="left" dir="rtl" className="w-full overflow-y-auto sm:max-w-md">
          <SheetHeader>
            <SheetTitle>{panel === "requests" ? "طلبات التسجيل" : "فريق العمل"}</SheetTitle>
          </SheetHeader>
          <div className="mt-6 space-y-3 px-4">
            {staffQuery.isLoading ? <Loader2 className="size-5 animate-spin" /> : null}
            {panel === "requests" ? (
              pending.length === 0 ? (
                <p className="text-sm text-muted-foreground">لا توجد طلبات جديدة.</p>
              ) : (
                pending.map((m) => (
                  <div key={m.id} className="rounded-md border border-border bg-card p-4">
                    <p className="font-medium">{fullName(m)}</p>
                    <p className="text-sm text-muted-foreground" dir="ltr">@{m.username}</p>
                    <p className="text-xs text-muted-foreground">طلب بتاريخ {date(m.created_at)}</p>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" disabled={mutation.isPending} onClick={() => mutation.mutate({ id: m.id, action: "approve" })}>
                        <Check className="size-4" /> موافقة
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={mutation.isPending}
                        onClick={() => window.confirm(`رفض طلب ${fullName(m)}؟`) && mutation.mutate({ id: m.id, action: "reject" })}
                      >
                        <X className="size-4" /> رفض
                      </Button>
                    </div>
                  </div>
                ))
              )
            ) : workers.length === 0 ? (
              <p className="text-sm text-muted-foreground">لا يوجد عاملون بعد.</p>
            ) : (
              workers.map((m) => (
                <div key={m.id} className="flex items-center justify-between rounded-md border border-border bg-card p-4">
                  <div>
                    <p className="font-medium">{fullName(m)}</p>
                    <p className="text-sm text-muted-foreground" dir="ltr">@{m.username}</p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    aria-label={`إزالة ${fullName(m)}`}
                    disabled={mutation.isPending}
                    onClick={() => window.confirm(`إزالة ${fullName(m)} من فريق العمل؟`) && mutation.mutate({ id: m.id, action: "remove" })}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              ))
            )}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
