import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const { user, setUser, signInUserFunc, signInGoogleFunc } =
    useContext(AuthContext);

  const [email, setEmail] = useState("");

  const [show, setShow] = useState(false);

  const location = useLocation();
  const targetValue = location.state || "/";
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email?.value;
    const password = e.target.password?.value;

    signInUserFunc(email, password)
      .then((res) => {
        // console.log(res);

        if (!res.user.emailVerified) {
          toast.error("Your email is not verified");
          return;
        }
        setUser(res.user);
        toast.success("Login Success");
        navigate(targetValue);
        e.target.reset();
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;

        if (errorCode === "auth/wrong-password") {
          toast("Password is incorrect! ❌");
        } else if (errorCode === "auth/user-not-found") {
          toast("No user found with this email! ❌");
        } else if (errorCode === "auth/invalid-email") {
          toast("Invalid Email! ❌");
        } else {
          toast("Login Unsuccess");
        }
      });
  };

  const handleGoogleButton = () => {
    signInGoogleFunc()
      .then((res) => {
        // console.log(res);
        navigate(targetValue);
        toast("Login Successful");
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };

  const handleForgetButton = () => {
    navigate("/forgetpassword", { state: { email } });
    // console.log(email);
  };

  const handleShow = () => {
    setShow(!show);
  };

  return (
    <div className="flex min-h-screen justify-center items-center">
      <div className="card bg-[#1A1A1A] mx-auto border border-gray-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold">Login now!</h1>
          <form onSubmit={handleLogin}>
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                placeholder="Email"
              />
              <div className="relative">
                <label className="label">Password</label>
                <input
                  type={show ? "text" : "password"}
                  name="password"
                  className="input"
                  placeholder="Password"
                />

                <button
                  onClick={handleShow}
                  className="btn btn-xs absolute top-6 right-7"
                  type="button"
                >
                  {show ? <FaEye /> : <FaEyeSlash />}
                </button>
              </div>
              <div onClick={handleForgetButton}>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn-neutral mt-4">Login</button>

              {/* Google */}
              <button
                onClick={handleGoogleButton}
                type="button"
                className="btn bg-white mt-2 text-black border-[#e5e5e5]"
              >
                <svg
                  aria-label="Google logo"
                  width="16"
                  height="16"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 512 512"
                >
                  <g>
                    <path d="m0 0H512V512H0" fill="#fff"></path>
                    <path
                      fill="#34a853"
                      d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                    ></path>
                    <path
                      fill="#4285f4"
                      d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                    ></path>
                    <path
                      fill="#fbbc02"
                      d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                    ></path>
                    <path
                      fill="#ea4335"
                      d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                    ></path>
                  </g>
                </svg>
                Login with Google
              </button>
            </fieldset>

            <p>
              New here? Please{" "}
              <Link to={"/register"} className="text-blue-600">
                Register
              </Link>{" "}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
