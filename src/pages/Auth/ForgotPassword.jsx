import { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { LuKeyRound } from "react-icons/lu";
import { MdOutlineMailOutline } from "react-icons/md";
import { FiSend, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { forgotPasswordRequest } from "../../services/authService";
import Field from "../../components/Auth/Field";
import SubmitButton from "../../components/Auth/SubmitButton";

const forgotSchema = Yup.object({ email: Yup.string().email("Invalid email").required("Email required") });

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState("");

  return (
    <>
      <header className="text-center mb-6 max-w-md">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-input border border-border-input text-accent-link text-xs font-medium mb-3"><LuKeyRound /><span>Password Recovery</span></div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Reset your password</h1>
        <p className="text-xs sm:text-sm text-text-secondary">Forgot your password? Enter your email address and we will send you a verification code to reset it.</p>
      </header>

      <section className="w-full max-w-md bg-bg-card border border-border-card rounded-lg p-4 sm:p-card">
        {errorMsg && <p className="mb-3 text-sm text-red-400">{errorMsg}</p>}

        <Formik initialValues={{ email: "" }} validationSchema={forgotSchema} onSubmit={async (values, { setSubmitting }) => {
          setErrorMsg("");
          const cleanEmail = values.email.trim();
          try {
            await forgotPasswordRequest({ email: cleanEmail });
            toast.success("Verification code sent");
            navigate("/otp", { state: { email: cleanEmail } });
          } catch (err) {
            setErrorMsg(err?.response?.data?.message || "Send code failed");
          } finally {
            setSubmitting(false);
          }
        }}>
          {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
            <Form className="flex flex-col gap-3.5 sm:gap-4">
              <Field label="REGISTERED EMAIL" id="email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} icon={<MdOutlineMailOutline className="shrink-0" />} placeholder="you@domain.com" />
              {touched.email && errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}

              <SubmitButton type="submit" loading={isSubmitting} icon={<FiSend className="w-icon-sm h-icon-sm shrink-0" />} label="Send Verification Code" rightIcon={<FiArrowRight className="w-icon-sm h-icon-sm shrink-0" />} />

              <div className="mt-1 flex justify-center"><Link to="/login" className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary"><FiArrowLeft className="shrink-0" /><span>Back to Sign In</span></Link></div>
            </Form>
          )}
        </Formik>
      </section>
    </>
  );
}