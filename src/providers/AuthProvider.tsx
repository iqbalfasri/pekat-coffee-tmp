import * as stylex from "@stylexjs/stylex";
import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";

import { BottomSheet } from "#/components/ui/BottomSheet";
import { Button } from "#/components/ui/Button";
import { SegmentedControl } from "#/components/ui/SegmentedControl";
import { TextField } from "#/components/ui/TextField";
import { authClient } from "#/lib/auth";
import { EMAIL_PATTERN, OTP_LENGTH, RESEND_SECONDS } from "#/lib/constant";
import { useToast } from "#/providers/ToastProvider";
import {
  colors,
  duration,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  radius,
  space,
} from "#/styles/tokens.stylex";

type SessionData = typeof authClient.$Infer.Session | null;

interface AuthContextValue {
  session: SessionData;
  ready: boolean;
  openAuth: () => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return value;
}

type Mode = "masuk" | "daftar";
type Step = "email" | "otp";

const MODE_OPTIONS = [
  { value: "masuk" as const, label: "Masuk" },
  { value: "daftar" as const, label: "Daftar" },
];

const styles = stylex.create({
  stack: {
    display: "flex",
    flexDirection: "column",
    gap: space.lg,
  },
  hint: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.textMuted,
    margin: 0,
  },
  error: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    lineHeight: lineHeights.body,
    color: colors.danger,
    margin: 0,
  },
  emailRow: {
    display: "flex",
    alignItems: "center",
    gap: space.md,
    paddingInline: space.lg,
    paddingBlock: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceMuted,
  },
  emailCopy: {
    display: "flex",
    flexDirection: "column",
    gap: "1px",
    flex: 1,
    minWidth: 0,
  },
  emailLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    color: colors.textMuted,
  },
  emailValue: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  linkButton: {
    flexShrink: 0,
    background: "none",
    border: "none",
    padding: space.xs,
    borderRadius: radius.sm,
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.semibold,
    color: colors.brand,
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: duration.fast,
    ":hover": {
      backgroundColor: colors.brandSoft,
    },
  },
  otpRoot: {
    display: "flex",
    flexDirection: "column",
    gap: space.sm,
  },
  otpLabel: {
    fontFamily: fonts.ui,
    fontSize: fontSizes.label,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.body,
    color: colors.textSecondary,
  },
  otpInput: {
    width: "100%",
    height: "64px",
    paddingInline: space.xs,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radius.md,
    boxShadow: "none",
    letterSpacing: "0.35em",
    textAlign: "center",
    color: colors.textPrimary,
    fontFamily: fonts.display,
    fontSize: fontSizes.title,
    fontWeight: fontWeights.bold,
    fontVariantNumeric: "tabular-nums",
    outline: "none",
    ":focus": {
      borderColor: colors.brand,
      boxShadow: `0 0 0 3px ${colors.brandSoft}`,
    },
  },
  resendRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: space.md,
  },
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);

  const openAuth = useCallback(() => setOpen(true), []);
  const closeAuth = useCallback(() => setOpen(false), []);

  const signOut = useCallback(async () => {
    await authClient.signOut();
  }, []);

  return (
    <AuthContext.Provider value={{ session, ready: !isPending, openAuth, signOut }}>
      {children}
      {open ? <AuthFlow onClose={closeAuth} /> : null}
    </AuthContext.Provider>
  );
}

interface AuthFlowProps {
  onClose: () => void;
}

function AuthFlow({ onClose }: AuthFlowProps) {
  const { showToast } = useToast();
  const [step, setStep] = useState<Step>("email");
  const [mode, setMode] = useState<Mode>("masuk");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const otpRef = useRef<HTMLInputElement>(null);
  const otpId = useId();

  useEffect(() => {
    if (cooldown <= 0) return;
    const interval = window.setInterval(() => {
      setCooldown((seconds) => (seconds <= 1 ? 0 : seconds - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [cooldown]);

  useEffect(() => {
    if (step !== "otp") return;
    const frame = window.requestAnimationFrame(() => otpRef.current?.focus());
    return () => window.cancelAnimationFrame(frame);
  }, [step]);

  const sendCode = async () => {
    const normalized = email.trim();
    if (!EMAIL_PATTERN.test(normalized)) {
      setError("Masukkan alamat email yang valid.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const { error: sendError } = await authClient.emailOtp.sendVerificationOtp({
        email: normalized,
        type: "sign-in",
      });
      if (sendError) throw new Error(sendError.message || "Gagal mengirim kode verifikasi.");
      setStep("otp");
      setOtp("");
      setCooldown(RESEND_SECONDS);
      showToast(`Kode verifikasi dikirim ke ${normalized}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Gagal mengirim kode verifikasi.");
    } finally {
      setBusy(false);
    }
  };

  const resendCode = async () => {
    if (cooldown > 0 || busy) return;
    setBusy(true);
    setError("");
    try {
      const { error: sendError } = await authClient.emailOtp.sendVerificationOtp({
        email: email.trim(),
        type: "sign-in",
      });
      if (sendError) throw new Error(sendError.message || "Gagal mengirim ulang kode.");
      setCooldown(RESEND_SECONDS);
      showToast(`Kode verifikasi dikirim ulang ke ${email.trim()}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Gagal mengirim ulang kode.");
    } finally {
      setBusy(false);
    }
  };

  const verify = async () => {
    if (otp.trim().length !== OTP_LENGTH) {
      setError(`Masukkan kode ${OTP_LENGTH} digit dari emailmu.`);
      return;
    }
    setBusy(true);
    setError("");
    try {
      const { error: signInError } = await authClient.signIn.emailOtp({
        email: email.trim(),
        otp,
        name: mode === "daftar" ? name : undefined,
      });
      if (signInError) throw new Error(signInError.message || "Kode verifikasi tidak valid.");
      onClose();
      showToast(mode === "daftar" ? "Akun dibuat. Selamat menyeduh!" : "Selamat datang kembali!");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Kode verifikasi tidak valid.");
    } finally {
      setBusy(false);
    }
  };

  const backToEmail = () => {
    setStep("email");
    setError("");
  };

  const changeMode = (next: Mode) => {
    setMode(next);
    setError("");
  };

  const emailStep = (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void sendCode();
      }}
      {...stylex.props(styles.stack)}
    >
      <SegmentedControl<Mode>
        options={MODE_OPTIONS}
        value={mode}
        onChange={changeMode}
        ariaLabel="Mode masuk atau daftar"
      />
      {mode === "daftar" ? (
        <TextField
          label="Nama"
          placeholder="Nama kamu"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
        />
      ) : null}
      <TextField
        label="Email"
        type="email"
        placeholder="email@example.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        inputMode="email"
        autoComplete="email"
        enterKeyHint="send"
        error={error || undefined}
      />
      <p {...stylex.props(styles.hint)}>
        Tidak ada kata sandi. Kami kirim satu kode verifikasi ke email di atas.
      </p>
    </form>
  );

  const otpStep = (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void verify();
      }}
      {...stylex.props(styles.stack)}
    >
      <div {...stylex.props(styles.emailRow)}>
        <div {...stylex.props(styles.emailCopy)}>
          <span {...stylex.props(styles.emailLabel)}>Kode dikirim ke</span>
          <span {...stylex.props(styles.emailValue)}>{email}</span>
        </div>
        <button type="button" onClick={backToEmail} {...stylex.props(styles.linkButton)}>
          Ubah
        </button>
      </div>
      <label {...stylex.props(styles.otpRoot)} htmlFor={otpId}>
        <span {...stylex.props(styles.otpLabel)}>Kode verifikasi</span>
        <input
          ref={otpRef}
          id={otpId}
          value={otp}
          onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH))}
          inputMode="numeric"
          autoComplete="one-time-code"
          enterKeyHint="done"
          placeholder="XXXXXX"
          aria-invalid={error ? true : undefined}
          {...stylex.props(styles.otpInput)}
        />
      </label>
      {error ? (
        <p role="alert" {...stylex.props(styles.error)}>
          {error}
        </p>
      ) : (
        <p {...stylex.props(styles.hint)}>Periksa folder spam jika kode tidak muncul.</p>
      )}
      <div {...stylex.props(styles.resendRow)}>
        <span {...stylex.props(styles.hint)}>Belum menerima kode?</span>
        <Button
          variant="ghost"
          size="sm"
          loading={busy}
          disabled={cooldown > 0}
          onClick={() => void resendCode()}
        >
          {cooldown > 0 ? `Kirim ulang (${cooldown}s)` : "Kirim ulang"}
        </Button>
      </div>
    </form>
  );

  return (
    <BottomSheet
      open
      onClose={onClose}
      title={
        step === "otp"
          ? "Masukkan kode verifikasi"
          : mode === "daftar"
            ? "Buat akun"
            : "Masuk ke Pekat Coffee"
      }
      description={
        step === "otp"
          ? undefined
          : mode === "daftar"
            ? "Kami kirim kode 6 digit ke email untuk membuat akunmu."
            : "Kami kirim kode 6 digit ke email untuk masuk."
      }
      footer={
        step === "email" ? (
          <Button fullWidth size="lg" loading={busy} onClick={() => void sendCode()}>
            Kirim kode verifikasi
          </Button>
        ) : (
          <Button
            fullWidth
            size="lg"
            loading={busy}
            disabled={otp.length !== OTP_LENGTH}
            onClick={() => void verify()}
          >
            Verifikasi &amp; masuk
          </Button>
        )
      }
    >
      {step === "email" ? emailStep : otpStep}
    </BottomSheet>
  );
}
