import { useState, FormEvent } from "react";

type LoginError = "mismatch" | "failed" | null;
type FieldErrors = { email?: string; password?: string };

function validate(email: string, password: string): FieldErrors {
  const errors: FieldErrors = {};
  const trimmed = email.trim();
  if (!trimmed) {
    errors.email = "Enter your email address";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    errors.email = "Enter an email address in the correct format, like name@example.com";
  }
  if (!password) {
    errors.password = "Enter your password";
  }
  return errors;
}

export default function LoginForm({ serviceName, onPasskey, onSubmit }: {
  serviceName: string;
  onPasskey: () => void;
  onSubmit: (email: string, password: string) => Promise<boolean>;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [error, setError] = useState<LoginError>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const errors = validate(email, password);
    setFieldErrors(errors);
    if (errors.email || errors.password) return;

    setSubmitting(true);
    try {
      const ok = await onSubmit(email.trim(), password);
      if (!ok) setError("mismatch");
    } catch {
      setError("failed");
    } finally {
      setSubmitting(false);
    }
  }

  const hasFieldErrors = Boolean(fieldErrors.email || fieldErrors.password);

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>Log in to {serviceName}</h1>

      <button type="button" onClick={onPasskey} aria-describedby="passkey-hint">
        Log in with a passkey
      </button>
      <p id="passkey-hint">
        A passkey lets you log in with your fingerprint, face or device PIN instead of a password.
      </p>
      <p>Or use your email and password</p>

      {hasFieldErrors && (
        <div role="alert">
          <h2>There is a problem</h2>
          <ul>
            {fieldErrors.email && <li><a href="#email">{fieldErrors.email}</a></li>}
            {fieldErrors.password && <li><a href="#password">{fieldErrors.password}</a></li>}
          </ul>
        </div>
      )}
      {error === "mismatch" && (
        <p role="alert">
          That email and password don't match. Check them and try again,
          or <a href="/reset-password">reset your password</a>.
        </p>
      )}
      {error === "failed" && (
        <p role="alert">
          Sorry, we couldn't log you in just now. Your details are still filled in,
          so you can try again in a minute.
        </p>
      )}

      <div>
        <label htmlFor="email">Email address</label>
        {fieldErrors.email && <p id="email-error">{fieldErrors.email}</p>}
        <input id="email" type="email" autoComplete="username webauthn"
          value={email} onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? "email-error" : undefined} />
      </div>

      <div>
        <label htmlFor="password">Password</label>
        {fieldErrors.password && <p id="password-error">{fieldErrors.password}</p>}
        <input id="password" type={showPassword ? "text" : "password"}
          autoComplete="current-password" value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-invalid={Boolean(fieldErrors.password)}
          aria-describedby={fieldErrors.password ? "password-error" : undefined} />
        <button type="button" aria-label="Show password" aria-pressed={showPassword}
          onClick={() => setShowPassword((v) => !v)}>
          <EyeIcon />
        </button>
      </div>

      <button type="submit" disabled={submitting}>
        {submitting ? "Logging in…" : "Log in"}
      </button>
      <p><a href="/reset-password">Forgot your password?</a></p>
    </form>
  );
}

function EyeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5C7 5 3 9 1 12c2 3 6 7 11 7s9-4 11-7c-2-3-6-7-11-7zm0 11a4 4 0 110-8 4 4 0 010 8z" />
    </svg>
  );
}
