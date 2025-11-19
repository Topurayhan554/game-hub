import React, { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";

const Register = () => {
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const {
    setUser,
    createUser,
    updateProfileFunc,
    sendEmailVerificationFunc,
    signOutFunc,
    signInGoogleFunc,
  } = useContext(AuthContext);

  const handleRegister = (e) => {
    e.preventDefault();

    const displayName = e.target.name?.value;
    const photoURL = e.target.photo?.value;
    const email = e.target.email?.value;
    const password = e.target.password?.value;

    // console.log({ displayName, photoURL, email, password });

    if (!/[A-Z]/.test(password)) {
      setError("Password must contain at least 1 uppercase letter");
      return;
    }
    if (!/[a-z]/.test(password)) {
      setError("Password must contain at least 1 lowercase letter");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    createUser(email, password)
      .then((result) => {
        const res = result.user;
        console.log(res);

        // updateProfile
        updateProfileFunc(displayName, photoURL)
          .then(() => {
            // console.log(res);

            sendEmailVerificationFunc()
              .then(() => {
                // console.log(res);

                signOutFunc().then(() => {
                  toast.success(
                    "Register success! Check your email and click the verification link to activate your account"
                  );
                  e.target.reset();
                });
              })
              .catch((e) => {
                toast.error(e.message);
              });
          })
          .catch((e) => {
            console.log(e.message);
            toast.error(e.message);
          });
      })
      .catch((error) => {
        const e = error.message;
        console.log(e);
        toast(e);
      });
  };

  const handleShowPassword = () => {
    setShow(!show);
  };

  const handleGoogleLogin = () => {
    signInGoogleFunc()
      .then((res) => {
        toast("Logged in successfully with Google!");
        // console.log(res);
      })
      .catch((e) => {
        toast.error("Failed to login with Google. Please try again.");
        console.log(e.message);
      });
  };

  return (
    <div className="flex min-h-screen justify-center items-center ">
      <div className="card bg-[#1A1A1A] mx-auto border border-gray-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-3xl font-bold">Register now!</h1>
          <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
              {/* name */}
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                required
                className="input"
                placeholder="Your name"
              />

              {/* Photo url */}
              <label className="label">Photo</label>
              <input
                type="text"
                name="photo"
                required
                className="input"
                placeholder="photo url"
              />

              {/* email */}
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                required
                className="input"
                placeholder="Email"
              />

              {/* password */}
              <div className="relative">
                <label className="label">Password</label>
                <input
                  type={show ? "text" : "password"}
                  name="password"
                  required
                  className="input"
                  placeholder="Password"
                />
                <button
                  onClick={handleShowPassword}
                  type="button"
                  className="btn btn-xs absolute top-6 right-7"
                >
                  {show ? <FaEye /> : <FaEyeSlash />}
                </button>
              </div>

              {error && <p className="text-red-600">{error}</p>}

              <button className="btn btn-neutral mt-4">Register</button>

              {/* Google */}
              <button
                onClick={handleGoogleLogin}
                type="button"
                className="btn mt-2 bg-white text-black border-[#e5e5e5]"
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
              Already have an account? Please{" "}
              <Link to={"/login"} className="text-blue-600">
                Login
              </Link>{" "}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
