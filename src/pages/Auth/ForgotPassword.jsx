import { Formik, Form } from "formik";
import { LuKeyRound } from "react-icons/lu";
import { MdOutlineMailOutline } from "react-icons/md";
import { FiSend, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import AuthHeader from "../../components/Auth/AuthHeader";
import InputField from "../../components/Auth/InputField";
import SubmitButton from "../../components/Auth/SubmitButton";

export default function ForgotPassword() {
  return (
    <>
      <AuthHeader icon={<LuKeyRound />} badge="Password Recovery" title="Reset your password" description="Forgot your password? Enter your email address and we will send you a 6-digit verification code to reset it." />

      <section className="w-full max-w-md bg-bg-card border border-border-card rounded-lg p-4 sm:p-card">
        <Formik
          initialValues={{
            email: "",
          }}
          onSubmit={(values) => {
            console.log("ForgotPassword values:", values);
          }}
        >
          {({ values, handleChange }) => (
            <Form className="flex flex-col gap-3.5 sm:gap-4">
              <InputField label="REGISTERED EMAIL" id="email" name="email" type="email" value={values.email} onChange={handleChange} icon={<MdOutlineMailOutline className="shrink-0" />} placeholder="you@domain.com" />
              <SubmitButton type="submit" icon={<FiSend className="w-icon-sm h-icon-sm shrink-0" />} label="Send Verification Code" rightIcon={<FiArrowRight className="w-icon-sm h-icon-sm shrink-0" />} />
              <div className="mt-1 flex justify-center"><Link to="/login" className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary"><FiArrowLeft className="shrink-0" /><span>Back to Sign In</span></Link></div>
            </Form>
          )}
        </Formik>
      </section>
    </>
  );
}