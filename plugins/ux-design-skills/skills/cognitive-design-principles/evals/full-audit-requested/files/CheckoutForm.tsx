import { useEffect, useState, FormEvent } from "react";

type Errors = Partial<Record<"email" | "card" | "cardConfirm" | "expiry" | "cvc", string>>;

export default function CheckoutForm({ total }: { total: string }) {
  const [secondsLeft, setSecondsLeft] = useState(10 * 60);
  const [email, setEmail] = useState("");
  const [card, setCard] = useState("");
  const [cardConfirm, setCardConfirm] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [marketing, setMarketing] = useState(true);
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    const id = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  function validate(): Errors {
    const next: Errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Invalid";
    if (!/^\d{13,19}$/.test(card.replace(/[\s-]/g, ""))) next.card = "Invalid";
    if (card.replace(/[\s-]/g, "") !== cardConfirm.replace(/[\s-]/g, "")) next.cardConfirm = "Invalid";
    if (!/^\d{1,2}[\/ ]\d{2}(\d{2})?$/.test(expiry.trim())) next.expiry = "Invalid";
    if (!/^\d{3,4}$/.test(cvc)) next.cvc = "Invalid";
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length === 0) {
      // submit order
    }
  }

  if (secondsLeft === 0) {
    return <p>Your session has expired. Please start again.</p>;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>Checkout</h1>
      <p>Time left to complete your order: {mm}:{ss}</p>
      <p>Total: {total}</p>

      <div>
        <label htmlFor="email">Email *</label>
        <input id="email" type="email" autoComplete="email" value={email}
          onChange={(e) => setEmail(e.target.value)} />
        {errors.email && <span role="alert">{errors.email}</span>}
      </div>

      <div>
        <label htmlFor="card">Card number *</label>
        <input id="card" inputMode="numeric" autoComplete="cc-number" value={card}
          onChange={(e) => setCard(e.target.value)} />
        {errors.card && <span role="alert">{errors.card}</span>}
      </div>

      <div>
        <label htmlFor="cardConfirm">Confirm card number *</label>
        <input id="cardConfirm" inputMode="numeric" autoComplete="cc-number" value={cardConfirm}
          onPaste={(e) => e.preventDefault()}
          onChange={(e) => setCardConfirm(e.target.value)} />
        {errors.cardConfirm && <span role="alert">{errors.cardConfirm}</span>}
      </div>

      <div>
        <label htmlFor="expiry">Expiry date *</label>
        <input id="expiry" autoComplete="cc-exp" placeholder="MM/YY" value={expiry}
          onChange={(e) => setExpiry(e.target.value)} />
        {errors.expiry && <span role="alert">{errors.expiry}</span>}
      </div>

      <div>
        <label htmlFor="cvc">Security code *</label>
        <input id="cvc" inputMode="numeric" autoComplete="cc-csc" value={cvc}
          onChange={(e) => setCvc(e.target.value)} />
        {errors.cvc && <span role="alert">{errors.cvc}</span>}
      </div>

      <label>
        <input type="checkbox" checked={marketing}
          onChange={(e) => setMarketing(e.target.checked)} />
        Send me news and offers
      </label>

      <button type="submit">Pay {total}</button>
    </form>
  );
}
