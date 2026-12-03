import { Formik, Form } from "formik";
import { LuKeyRound, LuShieldCheck } from "react-icons/lu";
import { MdOutlineMailOutline } from "react-icons/md";
import { FiLock, FiEye } from "react-icons/fi";
import { Link } from "react-router-dom";
import AuthHeader from "../../components/Auth/AuthHeader";
import InputField from "../../components/Auth/InputField";
import SubmitButton from "../../components/Auth/SubmitButton";

export default function Otp() {
  return (
    <>
      <AuthHeader icon={<LuKeyRound />} badge="Security Verification" title="Reset Your Password" description="Enter your 6-digit OTP code and choose a new secure password for your vault." />

      <section className="w-full max-w-md bg-bg-card border border-border-card rounded-lg p-4 sm:p-card">
        <Formik
          initialValues={{
            newPassword: "",
            confirmNewPassword: "",
          }}
          onSubmit={(values) => {
            console.log("Otp values:", values);
          }}
        >
          {({ values, handleChange }) => (
            <Form className="flex flex-col gap-3.5 sm:gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-bg-input border border-border-input rounded-md px-3 py-2.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 min-w-0 flex-1 text-text-primary"><MdOutlineMailOutline className="shrink-0 text-accent-link" /><span className="truncate">alex@example.com</span></div>
                <span className="inline-flex items-center gap-1 shrink-0 text-xs font-medium text-text-success"><LuShieldCheck className="w-icon-sm h-icon-sm shrink-0" /><span>Verified Email</span></span>
              </div>

              <InputField label="NEW PASSWORD" id="newPassword" name="newPassword" type="password" value={values.newPassword} onChange={handleChange} icon={<FiLock />} rightIcon={<FiEye />} placeholder="At least 8 characters" />
              <InputField label="CONFIRM NEW PASSWORD" id="confirmNewPassword" name="confirmNewPassword" type="password" value={values.confirmNewPassword} onChange={handleChange} icon={<FiLock />} rightIcon={<FiEye />} placeholder="Repeat your new password" />
              <SubmitButton type="submit" icon={<LuKeyRound className="w-icon-sm h-icon-sm" />} label="Reset Password" />
              <p className="mt-1 text-center text-xs wrap-break-word text-text-secondary">Remember your credentials? <Link to="/login" className="font-semibold text-text-primary hover:underline">Sign In</Link></p>
            </Form>
          )}
        </Formik>
      </section>
    </>
  );
}