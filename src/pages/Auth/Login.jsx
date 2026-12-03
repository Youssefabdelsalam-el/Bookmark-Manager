import { Formik, Form } from "formik";
import { FiLock, FiLogIn } from "react-icons/fi";
import { MdOutlineMailOutline } from "react-icons/md";
import { LuShieldCheck } from "react-icons/lu";
import { Link } from "react-router-dom";
import AuthHeader from "../../components/Auth/AuthHeader";
import InputField from "../../components/Auth/InputField";
import SubmitButton from "../../components/Auth/SubmitButton";
import SocialAuth from "../../components/Auth/SocialAuth";
import AuthFooter from "../../components/Auth/AuthFooter";

export default function Login() {
  return (
    <>
      <AuthHeader icon={<LuShieldCheck />} badge="Secure Sign In" title="Welcome back" description="Sign in to your LinkVault account to access your saved links and collections." />

      <section className="w-full max-w-md bg-bg-card border border-border-card rounded-lg p-4 sm:p-card">
        <Formik
          initialValues={{
            email: "",
            password: "",
            rememberMe: false,
          }}
          onSubmit={(values) => {
            console.log("Login values:", values);
          }}
        >
          {({ values, handleChange }) => (
            <Form className="flex flex-col gap-3.5 sm:gap-4">
              <InputField label="EMAIL ADDRESS" id="email" name="email" type="email" value={values.email} onChange={handleChange} icon={<MdOutlineMailOutline className="shrink-0" />} placeholder="you@example.com" />
              <InputField label="PASSWORD" id="password" name="password" type="password" value={values.password} onChange={handleChange} icon={<FiLock className="shrink-0" />} placeholder="••••••••" extraLabel={<Link to="/forgot-password" className="text-xs font-medium text-accent-link hover:underline shrink-0">Forgot password?</Link>} />
              <label className="flex items-center gap-2 text-xs text-text-secondary cursor-pointer"><input type="checkbox" name="rememberMe" checked={values.rememberMe} onChange={handleChange} className="h-4 w-4 shrink-0 accent-accent-primary cursor-pointer rounded" /><span>Remember me on this device</span></label>
              <SubmitButton type="submit" icon={<FiLogIn className="w-icon-sm h-icon-sm shrink-0" />} label="Sign In" />
              <SocialAuth label="OR CONTINUE WITH" />
              <AuthFooter text="Don't have an account?" linkText="Create one now →" to="/register" />
            </Form>
          )}
        </Formik>
      </section>
    </>
  );
}