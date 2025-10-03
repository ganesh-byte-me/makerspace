import { useDispatch } from "react-redux";
import TextFields from "../components/TextFields";
import Button from "../components/Button";
import PasswordToggle from "../components/PasswordField";
import { LogginIn } from "../buttonActions/loggingIn";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { isLoggedIn, warning } from "../store/atoms/isLoggedIn";
import * as yup from "yup"; // Import Yup for validation
import Swal from 'sweetalert2';
import GlobalConfig from "../../../config/GlobalConfig";

// Define a validation schema using Yup
const schema = yup.object().shape({
  email: yup
    .string()
    .email("Invalid email format")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters long")
    .required("Password is required"),
});

export default function Signin() {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [blockedUntil, setBlockedUntil] = useState(null);
  const setIsLoggedInS = useSetRecoilState(isLoggedIn);
  const warningS = useRecoilValue(warning);
  const setWarning = useSetRecoilState(warning);
  const navigate = useNavigate();

  // Function to handle form submission with validations
  const handleSignIn = () => {
    // Clear previous errors
    setEmailError("");
    setPasswordError("");
    setWarning("");

    // Validate the form using Yup schema
    schema
      .validate({ email, password }, { abortEarly: false })
      .then(() => {
        // If validation passes, attempt to log in
        LogginIn(email, password, setIsLoggedInS, navigate, setWarning, dispatch)
          .then((response) => {
            // Handle successful login
            if (response.success) {
              setWarning(""); // Clear warning on success
              
              // On successful login, ensure the IP is removed from the failed logins table
              fetch(`${GlobalConfig.nodeUrl}/api/clear-failed-login`, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "Authorization": `Bearer ${response.token}`
                }
              })
              .then(res => res.json())
              .then(data => {
                console.log("Failed login record cleanup:", data);
              })
              .catch(err => {
                console.error("Error cleaning up failed login record:", err);
                // Continue even if this fails - it won't affect user experience
              });
            }
          })
          .catch((error) => {
            console.error('Signin error response:', error.response);
            const err = error.response;
            if (err && err.status === 429) {
              const msg = err.data.message || 'Too many failed attempts. Please wait.';
              let blockMsg = msg;
              if (err.data.until) {
                const until = new Date(err.data.until);
                const now = new Date();
                const ms = until - now;
                let timeStr = '';
                if (ms < 60 * 1000) {
                  timeStr = `${Math.floor(ms / 1000)} seconds`;
                } else if (ms < 60 * 60 * 1000) {
                  timeStr = `${Math.ceil(ms / (60 * 1000))} minutes`;
                } else if (ms < 24 * 60 * 60 * 1000) {
                  timeStr = `${Math.ceil(ms / (60 * 60 * 1000))} hours`;
                } else {
                  timeStr = `${Math.ceil(ms / (24 * 60 * 60 * 1000))} days`;
                }
                blockMsg = `Your account has been blocked. Please try again in ${timeStr}.`;
                setBlockedUntil(until);
              }
              Swal.fire({ icon: 'error', title: 'Blocked', text: blockMsg });
              setWarning(blockMsg);
              return;
            }
            else if (err && err.status === 401) {
              const attempts = err.data.attempts;
              const msg = err.data.message || `Invalid credentials. You have ${attempts} attempt${attempts !== 1 ? 's' : ''} left.`;
              Swal.fire({ icon: 'error', title: 'Login Failed', text: msg });
              setWarning(msg);
              if (typeof attempts === 'number') setPassword('');
              else if (err.data.message === 'Invalid password') setPassword('');
            }
            else if (err && err.status === 403) {
              let blockMsg = err.data.message;
              if (err.data && err.data.expires) {
                const until = new Date(err.data.expires);
                const now = new Date();
                const ms = until - now;
                let timeStr = '';
                if (ms < 60 * 1000) {
                  timeStr = `${Math.floor(ms / 1000)} seconds`;
                } else if (ms < 60 * 60 * 1000) {
                  timeStr = `${Math.ceil(ms / (60 * 1000))} minutes`;
                } else if (ms < 24 * 60 * 60 * 1000) {
                  timeStr = `${Math.ceil(ms / (60 * 60 * 1000))} hours`;
                } else {
                  timeStr = `${Math.ceil(ms / (24 * 60 * 60 * 1000))} days`;
                }
                blockMsg = `Your account has been blocked. Please try again in ${timeStr}.`;
                setBlockedUntil(until);
              }
              Swal.fire({ icon: 'error', title: 'Blocked', text: blockMsg });
              setWarning(blockMsg || 'Your account has been blocked. Please contact support.');
            }
            else {
              setWarning('Invalid email or password. Please try again.');
            }
          });
      })
      .catch((validationError) => {
        // Handle Yup validation errors
        validationError.inner.forEach((err) => {
          if (err.path === "email") setEmailError(err.message);
          if (err.path === "password") setPasswordError(err.message);
        });
      });
  };

  // New: Handle key press events; if "Enter" is pressed, attempt to sign in.
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSignIn();
    }
  };

  useEffect(() => {
    if (blockedUntil) {
      const now = new Date();
      const ms = new Date(blockedUntil) - now;
      const timer = setTimeout(() => setBlockedUntil(null), ms);
      return () => clearTimeout(timer);
    }
  }, [blockedUntil]);

  return (
    <div
      className="flex justify-center items-center h-screen w-screen bg-cover bg-center bg-no-repeat backdrop-blur-lg"
      style={{
        backgroundImage: `url('3D-Printing.jpg')`, // Adjust this to the name of your image
      }}
    >
      {/* Outer frame with two sections */}
      <div
        className="sm:flex w-[85%] h-[65%] sm:h-[68%] xl:w-[80%] xl:h-[80%] bg-white bg-opacity-100 shadow-lg overflow-hidden"
        style={{ borderRadius: "50px" }}
      >
        {/* Left Section: Sign In */}
        <div
          className="w-full h-full lg:w-1/2 bg-white p-6 sm:p-8 flex flex-col justify-center items-center"
          onKeyDown={handleKeyDown}  // Enter key will trigger sign in
        >
          <h2 className="text-4xl xl:text-7xl font-bold mb-4 xl:mb-12 text-gray-800">
            Sign In
          </h2>

          {/* Email Input */}
          <TextFields
          onChange={(e) => setEmail(e.target.value)}
          label={"Email"}
          value={email}
          placeholder={"Enter your email"}
          className={`w-full mb-4 ${emailError ? "border-red-500 text-left text-lg" : "border-gray-300"}`}
          error={emailError}
          />

          {emailError && <p className="text-red-500 text-sm">{emailError}</p>}

          {/* Password Input */}
          <PasswordToggle
          onChange={(e) => setPassword(e.target.value)}
          label={"Password"}
          value={password}
          placeholder={"Enter Password"}
          className={`w-full mb-4 ${passwordError ? "border-red-500 text-left text-lg" : "border-gray-300"}`}
          error={passwordError}
          />

          {passwordError && <p className="text-red-500 text-sm">{passwordError}</p>}

          {/* Remember me and Forgot Password */}
          <div className="flex justify-between items-center text-sm text-gray-600 mb-4 mt-4">
            <div className="flex items-center">
              <div className="w-full block md:flex justify-evenly">
                <Link
                  to="/forgotpassword"
                  className="xl:text-2xl text-blue-600 hover:underline mt-4"
                >
                  Forgot Your Password?
                </Link>
              </div>
            </div>
          </div>

          {/* Warning Message */}
          <div className="text-red-500 mb-4">
            {warningS !== "" ? warningS : ""}
          </div>

          {blockedUntil && <p className="text-yellow-700">Your account is blocked. Please try again at {blockedUntil.toLocaleTimeString()}.</p>}

          {/* Log In Button */}
          <Button
            onClick={handleSignIn}
            label={blockedUntil ? 'Blocked' : 'SIGN IN'}
            className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
            disabled={!!blockedUntil}
          />
        </div>

        {/* Right Section */}
        <div className="hidden lg:flex w-1/2 bg-[#115175] text-white flex-col justify-center items-center rounded-r-lg">
          <h2 className="text-xl lg:text-4xl xl:text-5xl font-bold mb-4">
            New to Makerspace!
          </h2>
          <p className="text-lg xl:text-2xl text-center mb-8">
            Register with your personal details to use all of site features
          </p>
          <Button
            label={"SIGN UP"}
            className="bg-white text-blue-800 px-6 py-2 rounded-md hover:bg-gray-200"
            onClick={() => navigate("/signup")}
          />
        </div>
      </div>
    </div>
  );
}
