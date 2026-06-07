import { useState } from "react";
import { addSubscriber } from "@/lib/subscribers";
import { toast } from "sonner";

export function SubscribeForm({ source, compact = false }: { source?: string; compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const result = addSubscriber(email, source);
    setSubmitting(false);
    if (!result.ok) {
      toast.error("Please enter a valid email.");
      return;
    }
    if (result.isNew) {
      toast.success("Welcome. You'll receive every new dispatch from Devereaux.", { duration: 5000 });
    } else {
      toast("You're already on the list. Watch your inbox.", { duration: 4000 });
    }
    setEmail("");
  };

  return (
    <form onSubmit={onSubmit} className={compact ? "flex gap-2" : "flex flex-col sm:flex-row gap-3 max-w-xl"}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="flex-1 bg-ink/60 border border-border focus:border-gold outline-none px-4 py-3 text-sm placeholder:text-muted-foreground/60 transition-colors"
        aria-label="Email address"
      />
      <button
        type="submit"
        disabled={submitting}
        className="bg-gold-foil px-6 py-3 text-[0.7rem] tracking-[0.28em] uppercase font-medium hover:brightness-110 transition disabled:opacity-50"
      >
        {submitting ? "Sending…" : "Follow Devereaux"}
      </button>
    </form>
  );
}
