import { useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { FiLock, FiLogIn, FiArrowRight } from "react-icons/fi";
import { MdOutlineMailOutline } from "react-icons/md";
import { LuShieldCheck } from "react-icons/lu";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { loginRequest } from "../../services/authService";
import Field from "../../components/Auth/Field";
import SubmitButton from "../../components/Auth/SubmitButton";
import SocialAuth from "../../components/Auth/SocialAuth";

const loginSchema = Yup.object({ email: Yup.string().email("Invalid email").required("Email required"), password: Yup.string().required("Password required") });

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const [errorMsg, setErrorMsg] = useState("");
  const savedEmail = localStorage.getItem("rememberedEmail") || "";

  return (
    <>
      <header className="text-center mb-6 max-w-md">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bg-input border border-border-input text-accent-link text-xs font-medium mb-3"><LuShieldCheck /><span>Secure Sign In</span></div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Welcome back</h1>
        <p className="text-xs sm:text-sm text-text-secondary">Sign in to your LinkVault account to access your saved links and collections.</p>
      </header>

      <section className="w-full max-w-md bg-bg-card border border-border-card rounded-lg p-4 sm:p-card">
        {errorMsg && <p className="mb-3 text-sm text-red-400">{errorMsg}</p>}

        <Formik initialValues={{ email: location.state?.email || savedEmail, password: "", rememberMe: Boolean(savedEmail) }} validationSchema={loginSchema} onSubmit={async (values, { setSubmitting }) => {
          setErrorMsg("");
          const cleanEmail = values.email.trim();
          try {
            const res = await loginRequest({ email: cleanEmail, password: values.password });
            const token = res?.data?.accessToken || res?.accessToken || res?.data?.token || res?.token;
            if (token) {
              if (values.rememberMe) { localStorage.setItem("token", token); sessionStorage.removeItem("token"); }
              else { sessionStorage.setItem("token", token); localStorage.removeItem("token"); }
            }
            if (values.rememberMe) localStorage.setItem("rememberedEmail", cleanEmail);
            else localStorage.removeItem("rememberedEmail");
            toast.success("Welcome back!");
            navigate("/");
          } catch (err) {
            setErrorMsg(err?.response?.data?.message || "Wrong email or password");
          } finally {
            setSubmitting(false);
          }
        }}>
          {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
            <Form className="flex flex-col gap-3.5 sm:gap-4">
              <Field label="EMAIL ADDRESS" id="email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} icon={<MdOutlineMailOutline className="shrink-0" />} placeholder="you@example.com" />
              {touched.email && errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}

              <Field label="PASSWORD" id="password" name="password" type="password" value={values.password} onChange={handleChange} onBlur={handleBlur} icon={<FiLock className="shrink-0" />} placeholder="••••••••" extraLabel={<Link to="/forgot-password" className="text-xs font-medium text-accent-link hover:underline shrink-0">Forgot password?</Link>} />
              {touched.password && errors.password && <p className="mt-1 text-xs text-red-400">{errors.password}</p>}

              <label className="flex items-center gap-2 text-xs text-text-secondary cursor-pointer"><input type="checkbox" name="rememberMe" checked={values.rememberMe} onChange={handleChange} className="h-4 w-4 shrink-0 accent-accent-primary cursor-pointer rounded" /><span>Remember me on this device</span></label>

              <SubmitButton type="submit" loading={isSubmitting} icon={<FiLogIn className="w-icon-sm h-icon-sm shrink-0" />} label="Sign In" />
              <SocialAuth label="OR CONTINUE WITH" />
              <footer className="mt-1 text-center">
                <p className="text-xs text-text-secondary wrap-break-word">Don&apos;t have an account? <Link to="/register" className="inline-flex items-center gap-1 font-semibold text-text-primary hover:underline"><span>Create one now</span><FiArrowRight className="w-3.5 h-3.5 shrink-0" /></Link></p>
              </footer>
            </Form>
          )}
        </Formik>
      </section>
    </>
  );
}