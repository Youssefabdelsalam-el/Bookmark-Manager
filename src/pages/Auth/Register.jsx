import { Formik, Form } from "formik";
import { FiLock, FiUser } from "react-icons/fi";
import { MdOutlineMailOutline } from "react-icons/md";
import { GoPersonAdd } from "react-icons/go";
import { Link } from "react-router-dom";
import AuthHeader from "../../components/Auth/AuthHeader";
import InputField from "../../components/Auth/InputField";
import TermsCheckbox from "../../components/Auth/TermsCheckbox";
import SubmitButton from "../../components/Auth/SubmitButton";
import SocialAuth from "../../components/Auth/SocialAuth";
import AuthFooter from "../../components/Auth/AuthFooter";

export default function Register() {
  return (
    <>
      <AuthHeader badge="Free Vault Account" title="Create your account" description="Join LinkVault to store, tag, and organize all your essential bookmarks in one secure vault." />

      <section className="w-full max-w-md bg-bg-card border border-border-card rounded-lg p-4 sm:p-card">
        <Formik
          initialValues={{
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
            agreedToTerms: false,
          }}
          onSubmit={(values) => {
            console.log("Register values:", values);
          }}
        >
          {({ values, handleChange }) => (
            <Form className="flex flex-col gap-3.5 sm:gap-4">
              <InputField label="FULL NAME" id="fullName" name="fullName" type="text" value={values.fullName} onChange={handleChange} icon={<FiUser className="shrink-0" />} placeholder="Sarah Connor" />
              <InputField label="EMAIL ADDRESS" id="email" name="email" type="email" value={values.email} onChange={handleChange} icon={<MdOutlineMailOutline className="shrink-0" />} placeholder="you@domain.com" />
              <InputField label="PASSWORD" id="password" name="password" type="password" value={values.password} onChange={handleChange} icon={<FiLock className="shrink-0" />} placeholder="At least 8 characters" />
              <InputField label="CONFIRM PASSWORD" id="confirmPassword" name="confirmPassword" type="password" value={values.confirmPassword} onChange={handleChange} icon={<FiLock className="shrink-0" />} placeholder="Repeat your password" />
              <TermsCheckbox name="agreedToTerms" checked={values.agreedToTerms} onChange={handleChange} label={<p className="wrap-break-word">I agree to LinkVault&apos;s <Link to="/terms" className="text-text-primary underline hover:text-accent-primary">Terms of Service</Link> and <Link to="/privacy" className="text-text-primary underline hover:text-accent-primary">Privacy Policy</Link>.</p>} />
              <SubmitButton type="submit" icon={<GoPersonAdd className="w-icon-sm h-icon-sm shrink-0" />} label="Create Account" />
              <SocialAuth label="OR SIGN UP WITH" />
              <AuthFooter text="Already have an account?" linkText="Log in" to="/login" />
            </Form>
          )}
        </Formik>
      </section>
    </>
  );
}