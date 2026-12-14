import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { FiLock, FiUser } from "react-icons/fi";
import { MdOutlineMailOutline } from "react-icons/md";
import { GoPersonAdd } from "react-icons/go";
import { toast } from "sonner";
import { registerRequest } from "../../services/authService";
import Field from "../../components/Auth/Field";
import TermsCheckbox from "../../components/Auth/TermsCheckbox";
import SubmitButton from "../../components/Auth/SubmitButton";
import SocialAuth from "../../components/Auth/SocialAuth";

const passwordSchema = Yup.string().min(8, "Min 8 characters").matches(/[A-Z]/, "Uppercase required").matches(/[a-z]/, "Lowercase required").matches(/\d/, "Number required").matches(/[@$!%*?&]/, "Special char (@$!%*?&) required").required("Password required");
const registerSchema = Yup.object({ fullName: Yup.string().trim().required("Name required"), email: Yup.string().email("Invalid email").required("Email required"), password: passwordSchema, confirmPassword: Yup.string().oneOf([Yup.ref("password")], "Passwords don't match").required("Confirm password required"), agreedToTerms: Yup.boolean().oneOf([true], "Accept terms first") });

export default function Register() {
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState("");

  const handleRegister = async (values, { setSubmitting }) => {
    setErrorMsg("");
    try {
      await registerRequest({ name: values.fullName.trim(), email: values.email.trim(), password: values.password, confirmPassword: values.confirmPassword });
      toast.success("Account created");
      navigate("/reset-password", { state: { email: values.email.trim() } });
    } catch (err) {
      setErrorMsg(err?.response?.data?.message || "Register failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <header className="text-center mb-6 max-w-md">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-input border border-border-input text-accent-link text-xs font-medium mb-3"><span>Free Vault Account</span></div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Create your account</h1>
        <p className="text-xs sm:text-sm text-text-secondary">Join LinkVault to store, tag, and organize all your essential bookmarks in one secure vault.</p>
      </header>

      <section className="w-full max-w-md bg-bg-card border border-border-card rounded-lg p-4 sm:p-card">
        {errorMsg && <p className="mb-3 text-sm text-red-400">{errorMsg}</p>}

        <Formik initialValues={{ fullName: "", email: "", password: "", confirmPassword: "", agreedToTerms: false }} validationSchema={registerSchema} onSubmit={handleRegister}>
          {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
            <Form className="flex flex-col gap-3.5 sm:gap-4">
              <Field label="FULL NAME" id="fullName" name="fullName" type="text" value={values.fullName} onChange={handleChange} onBlur={handleBlur} icon={<FiUser className="shrink-0" />} placeholder="Sarah Connor" />
              {touched.fullName && errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>}

              <Field label="EMAIL ADDRESS" id="email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} icon={<MdOutlineMailOutline className="shrink-0" />} placeholder="you@domain.com" />
              {touched.email && errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}

              <Field label="PASSWORD" id="password" name="password" type="password" value={values.password} onChange={handleChange} onBlur={handleBlur} icon={<FiLock className="shrink-0" />} placeholder="At least 8 characters" />
              {touched.password && errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}

              <Field label="CONFIRM PASSWORD" id="confirmPassword" name="confirmPassword" type="password" value={values.confirmPassword} onChange={handleChange} onBlur={handleBlur} icon={<FiLock className="shrink-0" />} placeholder="Repeat your password" />
              {touched.confirmPassword && errors.confirmPassword && <p className="mt-1 text-xs text-red-400">{errors.confirmPassword}</p>}

              <TermsCheckbox name="agreedToTerms" checked={values.agreedToTerms} onChange={handleChange} onBlur={handleBlur} label={<p className="wrap-break-word">I agree to LinkVault&apos;s <Link to="/terms" className="text-text-primary underline hover:text-accent-primary">Terms of Service</Link> and <Link to="/privacy" className="text-text-primary underline hover:text-accent-primary">Privacy Policy</Link>.</p>} />
              {touched.agreedToTerms && errors.agreedToTerms && <p className="mt-1 text-xs text-red-400">{errors.agreedToTerms}</p>}

              <SubmitButton type="submit" loading={isSubmitting} icon={<GoPersonAdd className="w-icon-sm h-icon-sm shrink-0" />} label="Create Account" />
              <SocialAuth label="OR SIGN UP WITH" />
              <footer className="mt-1 text-center">
                <p className="text-xs text-text-secondary wrap-break-word">Already have an account? <Link to="/login" className="font-semibold text-text-primary hover:underline">Log in</Link></p>
              </footer>
            </Form>
          )}
        </Formik>
      </section>
    </>
  );
}