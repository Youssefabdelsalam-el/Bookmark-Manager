import { useRef, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { LuKeyRound, LuShieldCheck } from "react-icons/lu";
import { MdOutlineMailOutline } from "react-icons/md";
import { FiLock } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { resetPasswordRequest, resendOtpRequest } from "../../services/authService";
import Field from "../../components/Auth/Field";
import SubmitButton from "../../components/Auth/SubmitButton";

const passwordSchema = Yup.string().min(8, "Min 8 characters").matches(/[A-Z]/, "Uppercase required").matches(/[a-z]/, "Lowercase required").matches(/\d/, "Number required").matches(/[@$!%*?&]/, "Special char (@$!%*?&) required").required("Password required");
const resetSchema = Yup.object({ newPassword: passwordSchema, confirmNewPassword: Yup.string().oneOf([Yup.ref("newPassword")], "Passwords don't match").required("Confirm password required") });
const codeFields = ["code0", "code1", "code2", "code3"];

export default function Otp() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";
  const inputsRef = useRef([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [resending, setResending] = useState(false);
  const [resendCount, setResendCount] = useState(0);
  const [remainingResends, setRemainingResends] = useState(5);
  const [isRateLimited, setIsRateLimited] = useState(false);

  const isResendBlocked = isRateLimited || resendCount >= 5 || remainingResends <= 0;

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
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-input border border-border-input text-accent-link text-xs font-medium mb-3"><LuKeyRound /><span>Security Verification</span></div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Reset Your Password</h1>
        <p className="text-xs sm:text-sm text-text-secondary">Enter your 4-digit OTP code and choose a new secure password for your vault.</p>
      </header>

      <section className="w-full max-w-md bg-bg-card border border-border-card rounded-lg p-4 sm:p-card">
        {errorMsg && <p className="mb-3 text-sm text-red-400">{errorMsg}</p>}
        {isResendBlocked && <p className="mb-3 text-sm text-red-400">Resend limit reached (5 max). Blocked for 1 hour.</p>}

        <Formik initialValues={{ code0: "", code1: "", code2: "", code3: "", newPassword: "", confirmNewPassword: "" }} validationSchema={resetSchema} onSubmit={async (values, { setSubmitting }) => {
          setErrorMsg("");
          const otp = `${values.code0}${values.code1}${values.code2}${values.code3}`.trim();
          if (!email) { setErrorMsg("Email missing"); setSubmitting(false); return; }
          if (otp.length < 4) { setErrorMsg("Enter 4-digit code"); setSubmitting(false); return; }
          try {
            await resetPasswordRequest({ email, otp, newPassword: values.newPassword, confirmNewPassword: values.confirmNewPassword });
            toast.success("Password updated");
            navigate("/login", { state: { email } });
          } catch (err) {
            setErrorMsg(err?.response?.data?.message || "Reset failed");
          } finally {
            setSubmitting(false);
          }
        }}>
          {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
            <Form className="flex flex-col gap-3.5 sm:gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-bg-input border border-border-input rounded-md px-3 py-2.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 min-w-0 flex-1 text-text-primary"><MdOutlineMailOutline className="shrink-0 text-accent-link" /><span className="truncate">{email || "No email provided"}</span></div>
                <span className="inline-flex items-center gap-1 shrink-0 text-xs font-medium text-text-success"><LuShieldCheck className="w-icon-sm h-icon-sm shrink-0" /><span>Verified Email</span></span>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-text-secondary uppercase text-center">4-DIGIT SECURITY CODE</label>
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                  {codeFields.map((fieldName, index) => (
                    <input key={fieldName} ref={(el) => { inputsRef.current[index] = el; }} type="text" inputMode="numeric" autoComplete="off" name={fieldName} value={values[fieldName]} maxLength={1} onChange={(e) => { const cleanVal = e.target.value.replace(/\D/g, "").slice(-1); handleChange({ target: { name: fieldName, value: cleanVal } }); if (cleanVal && index < codeFields.length - 1) inputsRef.current[index + 1]?.focus(); }} onKeyDown={(e) => { if (e.key === "Backspace" && !values[fieldName] && index > 0) inputsRef.current[index - 1]?.focus(); }} className="min-w-0 h-11 sm:h-12 text-center text-base sm:text-lg font-semibold bg-bg-input border border-border-input rounded-md text-text-primary outline-none focus:border-accent-primary" />
                  ))}
                </div>
              </div>

              <button type="button" onClick={handleResendOtp} disabled={resending || isResendBlocked} className="w-full py-2.5 px-3 text-xs font-medium text-accent-link bg-accent-link/10 hover:bg-accent-link/20 border border-accent-link/30 rounded-md transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">{resending ? "Resending..." : `Resend OTP Code (${remainingResends} left)`}</button>

              <Field label="NEW PASSWORD" id="newPassword" name="newPassword" type="password" value={values.newPassword} onChange={handleChange} onBlur={handleBlur} icon={<FiLock />} placeholder="At least 8 characters" />
              {touched.newPassword && errors.newPassword && <p className="mt-1 text-xs text-red-400">{errors.newPassword}</p>}

              <Field label="CONFIRM NEW PASSWORD" id="confirmNewPassword" name="confirmNewPassword" type="password" value={values.confirmNewPassword} onChange={handleChange} onBlur={handleBlur} icon={<FiLock />} placeholder="Repeat your new password" />
              {touched.confirmNewPassword && errors.confirmNewPassword && <p className="mt-1 text-xs text-red-400">{errors.confirmNewPassword}</p>}

             <SubmitButton type="submit" loading={isSubmitting} icon={<LuKeyRound className="w-icon-sm h-icon-sm" />} label="Reset Password" />
              <p className="mt-1 text-center text-xs wrap-break-word text-text-secondary">Remember your credentials? <Link to="/login" className="font-semibold text-text-primary hover:underline">Sign In</Link></p>
            </Form>
          )}
        </Formik>
      </section>
    </>
  );
}