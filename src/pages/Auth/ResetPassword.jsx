import { useState, useEffect, useRef } from "react";
import { Formik, Form } from "formik";
import { LuShieldCheck } from "react-icons/lu";
import { MdOutlineMailOutline } from "react-icons/md";
import { FiCheckCircle, FiArrowRight, FiArrowLeft } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { verifyOtpRequest, resendOtpRequest } from "../../services/authService";
import SubmitButton from "../../components/Auth/SubmitButton";

const codeFields = ["code0", "code1", "code2", "code3"];

export default function ResetPassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";
  const inputsRef = useRef([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [resending, setResending] = useState(false);
  const [resendCount, setResendCount] = useState(0);
  const [remainingResends, setRemainingResends] = useState(5);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);

  const isExpired = secondsLeft === 0;
  const isResendBlocked = isRateLimited || resendCount >= 5 || remainingResends <= 0;

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => { setSecondsLeft((prev) => prev - 1); }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  const handleResendOtp = async () => {
    setErrorMsg("");
    if (!email) { setErrorMsg("Email missing"); return; }
    if (isResendBlocked) { setErrorMsg("Too many resend attempts. Try again after 1 hour."); return; }
    setResending(true);
    try {
      const res = await resendOtpRequest({ email });
      const nextCount = resendCount + 1;
      const apiRemaining = res?.data?.remainingAttempts ?? res?.data?.remaining ?? (5 - nextCount);
      setResendCount(nextCount);
      setRemainingResends(apiRemaining);
      if (apiRemaining <= 0 || nextCount >= 5) setIsRateLimited(true);
      setSecondsLeft(15 * 60);
      toast.success(`Code sent again (${apiRemaining} attempts left)`);
    } catch (err) {
      if (err?.response?.status === 429) { setIsRateLimited(true); setRemainingResends(0); setErrorMsg(err?.response?.data?.message || "Too many requests. Resend blocked for 1 hour."); }
      else { setErrorMsg(err?.response?.data?.message || "Resend failed"); }
    } finally {
      setResending(false);
    }
  };

  return (
    <>
      <header className="text-center mb-6 max-w-md">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-input border border-border-input text-accent-link text-xs font-medium mb-3"><LuShieldCheck /><span>Identity Verification</span></div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Enter verification code</h1>
        <p className="text-xs sm:text-sm text-text-secondary">We sent a 4-digit confirmation code to your email. Enter it below to verify your identity.</p>
      </header>

      <section className="w-full max-w-md bg-bg-card border border-border-card rounded-lg p-4 sm:p-card">
        {errorMsg && <p className="mb-3 text-sm text-red-400">{errorMsg}</p>}
        {isResendBlocked && <p className="mb-3 text-sm text-red-400">Resend limit reached (5 max). Blocked for 1 hour.</p>}

        <Formik initialValues={{ code0: "", code1: "", code2: "", code3: "" }} onSubmit={async (values, { setSubmitting }) => {
          setErrorMsg("");
          const otp = `${values.code0}${values.code1}${values.code2}${values.code3}`.trim();
          if (isExpired) { setSubmitting(false); return; }
          if (!email) { setErrorMsg("Email missing"); setSubmitting(false); return; }
          if (otp.length < 4) { setErrorMsg("Enter 4-digit code"); setSubmitting(false); return; }
          try {
            await verifyOtpRequest({ email, otp });
            toast.success("Account verified");
            navigate("/login", { state: { email } });
          } catch (err) {
            setErrorMsg(err?.response?.data?.message || "Invalid or expired OTP code");
          } finally {
            setSubmitting(false);
          }
        }}>
          {({ values, handleChange, isSubmitting }) => (
            <Form className="flex flex-col gap-3.5 sm:gap-4">
              <div className="flex items-center justify-between gap-2 bg-bg-input border border-border-input rounded-md px-3 py-2.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 text-text-primary"><MdOutlineMailOutline className="text-accent-link w-icon-sm h-icon-sm shrink-0" /><span className="truncate">{email || "No email provided"}</span></div>
                <Link to="/register" className="text-xs font-medium text-accent-link hover:underline shrink-0">Change</Link>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-text-secondary uppercase text-center">4-DIGIT SECURITY CODE</label>
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                  {codeFields.map((fieldName, index) => (
                    <input key={fieldName} ref={(el) => { inputsRef.current[index] = el; }} type="text" inputMode="numeric" autoComplete="off" name={fieldName} value={values[fieldName]} maxLength={1} disabled={isExpired} onChange={(e) => { const cleanVal = e.target.value.replace(/\D/g, "").slice(-1); handleChange({ target: { name: fieldName, value: cleanVal } }); if (cleanVal && index < codeFields.length - 1) inputsRef.current[index + 1]?.focus(); }} onKeyDown={(e) => { if (e.key === "Backspace" && !values[fieldName] && index > 0) inputsRef.current[index - 1]?.focus(); }} className="min-w-0 h-11 sm:h-14 text-center text-base sm:text-lg font-semibold bg-bg-input border border-border-input rounded-md text-text-primary outline-none focus:border-accent-primary disabled:opacity-50" />
                  ))}
                </div>
              </div>

              {!isExpired ? (
                <div className="bg-bg-input border border-border-input rounded-md py-2.5 px-3 text-center text-xs text-text-secondary">Didn&apos;t get a code? Resend in <span className="font-semibold text-text-primary">{minutes}:{seconds}</span></div>
              ) : (
                <button type="button" onClick={handleResendOtp} disabled={resending || isResendBlocked} className="w-full py-2.5 px-3 text-xs font-medium text-accent-link bg-accent-link/10 hover:bg-accent-link/20 border border-accent-link/30 rounded-md transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">{resending ? <span className="loading loading-dots loading-lg"></span> : `Resend OTP Code (${remainingResends} left)`}</button>
              )}

              <SubmitButton type="submit" loading={isSubmitting} icon={<FiCheckCircle className="w-icon-sm h-icon-sm shrink-0" />} label="Verify & Continue" rightIcon={<FiArrowRight className="w-icon-sm h-icon-sm shrink-0" />} />

              <div className="mt-1 flex justify-center"><Link to="/register" className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary"><FiArrowLeft className="shrink-0" /><span>Back to Register</span></Link></div>
            </Form>
          )}
        </Formik>
      </section>
    </>
  );
}