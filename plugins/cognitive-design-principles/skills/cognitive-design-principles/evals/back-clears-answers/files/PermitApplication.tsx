import { useState, FormEvent } from "react";

type Details = { fullName: string; email: string; postcode: string };
type Vehicle = { registration: string; make: string };

function DetailsStep({ onNext }: { onNext: (d: Details) => void }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [postcode, setPostcode] = useState("");
  const [errors, setErrors] = useState<Partial<Details>>({});

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Partial<Details> = {};
    if (!fullName.trim()) next.fullName = "Enter your full name";
    if (!email.includes("@")) next.email = "Enter an email address, like name@example.com";
    if (!postcode.trim()) next.postcode = "Enter the postcode where you live";
    setErrors(next);
    if (Object.keys(next).length === 0) onNext({ fullName, email, postcode });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Step 1 of 2: Your details</h2>
      <label htmlFor="fullName">Full name</label>
      <input id="fullName" autoComplete="name" value={fullName}
        onChange={(e) => setFullName(e.target.value)} aria-describedby="fullName-error" />
      {errors.fullName && <p id="fullName-error">{errors.fullName}</p>}

      <label htmlFor="email">Email address</label>
      <p id="email-hint">We'll send your permit to this address.</p>
      <input id="email" type="email" autoComplete="email" value={email}
        onChange={(e) => setEmail(e.target.value)} aria-describedby="email-hint email-error" />
      {errors.email && <p id="email-error">{errors.email}</p>}

      <label htmlFor="postcode">Home postcode</label>
      <input id="postcode" autoComplete="postal-code" value={postcode}
        onChange={(e) => setPostcode(e.target.value)} aria-describedby="postcode-error" />
      {errors.postcode && <p id="postcode-error">{errors.postcode}</p>}

      <button type="submit">Continue to vehicle details</button>
    </form>
  );
}

function VehicleStep({ onBack, onFinish }: { onBack: () => void; onFinish: (v: Vehicle) => void }) {
  const [registration, setRegistration] = useState("");
  const [make, setMake] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!registration.trim()) {
      setError("Enter your vehicle registration, like AB12 CDE");
      return;
    }
    onFinish({ registration, make });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <button type="button" onClick={onBack}>Back</button>
      <h2>Step 2 of 2: Your vehicle</h2>
      <label htmlFor="registration">Vehicle registration</label>
      <p id="registration-hint">This is on your number plate, like AB12 CDE.</p>
      <input id="registration" value={registration}
        onChange={(e) => setRegistration(e.target.value)} aria-describedby="registration-hint registration-error" />
      {error && <p id="registration-error">{error}</p>}

      <label htmlFor="make">Make (optional)</label>
      <input id="make" value={make} onChange={(e) => setMake(e.target.value)} />

      <button type="submit">Submit</button>
    </form>
  );
}

export default function PermitApplication({ onApply }: { onApply: (d: Details, v: Vehicle) => void }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [details, setDetails] = useState<Details | null>(null);

  if (step === 1) {
    return <DetailsStep onNext={(d) => { setDetails(d); setStep(2); }} />;
  }
  return (
    <VehicleStep
      onBack={() => setStep(1)}
      onFinish={(v) => details && onApply(details, v)}
    />
  );
}
