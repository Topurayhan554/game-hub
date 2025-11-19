import React, { use, useEffect, useState } from "react";
import { useLocation } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";
import MyContainer from "../components/MyContainer";

const ForgetPassword = () => {
  const { sendPasswordResetEmailFunc } = use(AuthContext);

  const [email, setEmail] = useState("");

  const [sent, setSent] = useState(false);

  const location = useLocation();

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (!email) {
      toast("Please enter your email address");
      return;
    }

    sendPasswordResetEmailFunc(email)
      .then(() => {
        setSent(true);
        toast.success("Password reset email sent! Please check your inbox.");
      })
      .catch((err) => {
        console.log(err.message);
        toast.error(err.message);
      });
  };

  return (
    <MyContainer>
      <title>Forget Password</title>
      <div className="bg-[#1A1A1A] mx-auto border p-5 rounded-md border-gray-100 shadow-2xl w-full max-w-sm shrink-0">
        <div className="flex flex-col items-center justify-center h-[200px]">
          <h2 className="text-2xl mb-4 font-semibold">Forgot Password</h2>

          <form
            onSubmit={handleResetPassword}
            className="flex flex-col gap-3 w-64"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="border px-3 py-2 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              type="submit"
              className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Send Reset Link
            </button>
          </form>
        </div>
      </div>
    </MyContainer>
  );
};

export default ForgetPassword;
