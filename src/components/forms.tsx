import { useState, type FormEvent, type ReactNode } from "react";
import { ConfirmationScreen } from "./ConfirmationScreen";
import { ArrowRight } from "lucide-react";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow !text-charcoal/60 !text-[10px]">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

export function BookingForm() {
  const [done, setDone] = useState(false);
  if (done)
    return (
      <ConfirmationScreen
        headline="Thank you."
        body="Eve personally reviews every enquiry and will follow up within 48 hours."
      />
    );
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
  };
  return (
    <form onSubmit={onSubmit} className="grid gap-8 md:grid-cols-2">
      <Field label="Full Name"><input required className="field" type="text" placeholder="Jane Doe" /></Field>
      <Field label="Current Role"><input required className="field" type="text" placeholder="Chief Marketing Officer" /></Field>
      <Field label="Company"><input required className="field" type="text" placeholder="Acme Ltd." /></Field>
      <Field label="Email"><input required className="field" type="email" placeholder="jane@company.com" /></Field>
      <Field label="Session Type">
        <select required className="field" defaultValue="">
          <option value="" disabled>Select a session</option>
          <option>1:1 Wardrobe Consultation</option>
          <option>Executive Presence Coaching</option>
          <option>Full Styling Package</option>
        </select>
      </Field>
      <Field label="Preferred Date"><input required className="field" type="date" /></Field>
      <div className="md:col-span-2">
        <Field label="Tell Eve about the moment you're dressing for">
          <textarea rows={4} className="field resize-none" placeholder="A new role, a keynote, a board meeting…" />
        </Field>
      </div>
      <div className="md:col-span-2 flex justify-end mt-4">
        <button type="submit" className="btn-gold">
          Request Styling Session <ArrowRight size={14} strokeWidth={1.5} />
        </button>
      </div>
    </form>
  );
}

export function StyleGuideForm({ compact = false }: { compact?: boolean }) {
  const [done, setDone] = useState(false);
  if (done)
    return (
      <ConfirmationScreen
        headline="Check your inbox."
        body="Your guide is on its way. Look out for a note from Eve within the hour."
      />
    );
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setDone(true); }}
      className={compact ? "flex flex-col sm:flex-row gap-3 max-w-xl" : "grid gap-6 max-w-lg"}
    >
      {!compact && <Field label="Full Name"><input required className="field" type="text" placeholder="Jane Doe" /></Field>}
      {compact ? (
        <>
          <input required className="field flex-1" type="email" placeholder="Your email address" />
          <button type="submit" className="btn-gold whitespace-nowrap">Get My Guide</button>
        </>
      ) : (
        <>
          <Field label="Email"><input required className="field" type="email" placeholder="jane@company.com" /></Field>
          <button type="submit" className="btn-gold self-start mt-2">Get My Guide <ArrowRight size={14} strokeWidth={1.5} /></button>
        </>
      )}
    </form>
  );
}

export function SpeakingEnquiryForm() {
  const [done, setDone] = useState(false);
  if (done)
    return (
      <ConfirmationScreen
        headline="Enquiry received."
        body="Eve will be in touch within 48 hours to discuss your event."
      />
    );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="grid gap-8 md:grid-cols-2">
      <Field label="Full Name"><input required className="field" type="text" /></Field>
      <Field label="Organization / Event"><input required className="field" type="text" /></Field>
      <Field label="Event Date"><input required className="field" type="date" /></Field>
      <Field label="Email"><input required className="field" type="email" /></Field>
      <div className="md:col-span-2">
        <Field label="Topic of Interest">
          <select required className="field" defaultValue="">
            <option value="" disabled>Select a topic</option>
            <option>Personal Brand &amp; Executive Presence</option>
            <option>Dressing for High-Stakes Moments</option>
            <option>Custom Topic</option>
          </select>
        </Field>
      </div>
      <div className="md:col-span-2">
        <Field label="Notes"><textarea rows={4} className="field resize-none" placeholder="Audience, format, anything else Eve should know…" /></Field>
      </div>
      <div className="md:col-span-2 flex justify-end">
        <button type="submit" className="btn-gold">Submit Enquiry <ArrowRight size={14} strokeWidth={1.5} /></button>
      </div>
    </form>
  );
}
