import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import type { ContactFormData } from "@/types";

const initialState: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

type Status = "idle" | "submitting" | "success";

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(initialState);
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (
    field: keyof ContactFormData
  ) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");

    window.setTimeout(() => {
      setStatus("success");
      setFormData(initialState);
    }, 900);
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-surface p-5 text-center"
        role="status"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="font-display text-[18px] font-semibold">
          Message sent
        </h3>
        <p className="max-w-sm text-[14px] text-muted sm:text-[15px]">
          Thanks for reaching out. Our team typically replies within one
          business day.
        </p>
        <Button variant="secondary" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:p-5"
      aria-label="Contact form"
    >
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-[14px] font-medium uppercase tracking-wide">
            Full name
          </label>
          <Input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={formData.name}
            onChange={handleChange("name")}
            placeholder="Ada Lovelace"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-[14px] font-medium uppercase tracking-wide">
            Email address
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={handleChange("email")}
            placeholder="ada@example.com"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="subject" className="text-[14px] font-medium uppercase tracking-wide">
          Subject
        </label>
        <Input
          id="subject"
          name="subject"
          type="text"
          required
          value={formData.subject}
          onChange={handleChange("subject")}
          placeholder="How can we help?"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-[14px] font-medium uppercase tracking-wide">
          Message
        </label>
        <Textarea
          id="message"
          name="message"
          required
          value={formData.message}
          onChange={handleChange("message")}
          placeholder="Tell us a little about what you need..."
        />
      </div>

      <Button
        type="submit"
        size="md"
        disabled={status === "submitting"}
        className="mt-1"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send message
          </>
        )}
      </Button>
    </form>
  );
}
