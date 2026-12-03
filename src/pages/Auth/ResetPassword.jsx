import { Formik, Form } from "formik";
import { LuShieldCheck } from "react-icons/lu";
import { MdOutlineMailOutline } from "react-icons/md";
import { FiCheckCircle, FiArrowRight, FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";
import AuthHeader from "../../components/Auth/AuthHeader";
import SubmitButton from "../../components/Auth/SubmitButton";

export default function ResetPassword() {
  return (
    <>
      <AuthHeader icon={<LuShieldCheck />} badge="Identity Verification" title="Enter verification code" description="We sent a 6-digit confirmation code to your email. Enter it below to verify your identity." />

      <section className="w-full max-w-md bg-bg-card border border-border-card rounded-lg p-4 sm:p-card">
        <Formik
          initialValues={{
            code0: "",
            code1: "",
            code2: "",
            code3: "",
            code4: "",
            code5: "",
          }}
          onSubmit={(values) => {
            console.log("ResetPassword values:", values);
          }}
        >
          {({ values, handleChange }) => (
            <Form className="flex flex-col gap-3.5 sm:gap-4">
              <div className="flex items-center justify-between gap-2 bg-bg-input border border-border-input rounded-md px-3 py-2.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 text-text-primary"><MdOutlineMailOutline className="text-accent-link w-icon-sm h-icon-sm shrink-0" /><span className="truncate">alex@example.com</span></div>
                <Link to="/forgot-password" className="text-xs font-medium text-accent-link hover:underline shrink-0">Change</Link>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-text-secondary uppercase text-center">6-DIGIT SECURITY CODE</label>
                <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
                  <input type="text" name="code0" value={values.code0} onChange={handleChange} maxLength={1} className="min-w-0 h-11 sm:h-14 text-center text-base sm:text-lg font-semibold bg-bg-input border border-border-input rounded-md text-text-primary outline-none focus:border-accent-primary" />
                  <input type="text" name="code1" value={values.code1} onChange={handleChange} maxLength={1} className="min-w-0 h-11 sm:h-14 text-center text-base sm:text-lg font-semibold bg-bg-input border border-border-input rounded-md text-text-primary outline-none focus:border-accent-primary" />
                  <input type="text" name="code2" value={values.code2} onChange={handleChange} maxLength={1} className="min-w-0 h-11 sm:h-14 text-center text-base sm:text-lg font-semibold bg-bg-input border border-border-input rounded-md text-text-primary outline-none focus:border-accent-primary" />
                  <input type="text" name="code3" value={values.code3} onChange={handleChange} maxLength={1} className="min-w-0 h-11 sm:h-14 text-center text-base sm:text-lg font-semibold bg-bg-input border border-border-input rounded-md text-text-primary outline-none focus:border-accent-primary" />
                  <input type="text" name="code4" value={values.code4} onChange={handleChange} maxLength={1} className="min-w-0 h-11 sm:h-14 text-center text-base sm:text-lg font-semibold bg-bg-input border border-border-input rounded-md text-text-primary outline-none focus:border-accent-primary" />
                  <input type="text" name="code5" value={values.code5} onChange={handleChange} maxLength={1} className="min-w-0 h-11 sm:h-14 text-center text-base sm:text-lg font-semibold bg-bg-input border border-border-input rounded-md text-text-primary outline-none focus:border-accent-primary" />
                </div>
              </div>

              <div className="bg-bg-input border border-border-input rounded-md py-2.5 px-3 text-center text-xs text-text-secondary">Didn't get a code? Resend in <span className="font-semibold text-text-primary">00:36</span></div>

              <SubmitButton type="submit" icon={<FiCheckCircle className="w-icon-sm h-icon-sm shrink-0" />} label="Verify & Continue" rightIcon={<FiArrowRight className="w-icon-sm h-icon-sm shrink-0" />} />
              <div className="mt-1 flex justify-center"><Link to="/forgot-password" className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary"><FiArrowLeft className="shrink-0" /><span>Back to Request Code</span></Link></div>
            </Form>
          )}
        </Formik>
      </section>
    </>
  );
}