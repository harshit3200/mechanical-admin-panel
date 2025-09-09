import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import loginImg from "../../../assets/Loginbg.png";
import PwdImg from "../../../assets/pwd-Illustrator.png";
import { PiEye, PiEyeSlash } from "react-icons/pi";
const PwdGenaretPage = () => {
  const [timer, setTimer] = useState(59);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRef = useRef(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    // Initialize the timer countdown
    const interval = setInterval(() => {
      setTimer((prevTimer) => (prevTimer > 0 ? prevTimer - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Handle OTP input change
  const handleChange = (e) => {
    const value = e.target.value;

    // Only allow digits
    if (!/^\d*$/.test(value)) return;

    // Update OTP state, limiting to 6 digits
    const newOtp = [...otp];
    for (let i = 0; i < 6; i++) {
      newOtp[i] = value[i] || "";
    }

    setOtp(newOtp);
  };

  // Handle backspace key
  const handleKeyDown = (e) => {
    // Handle backspace
    if (e.key === "Backspace") {
      const newOtp = [...otp];
      const lastFilledIndex = newOtp.map((val) => val !== "").lastIndexOf(true);

      if (lastFilledIndex !== -1) {
        newOtp[lastFilledIndex] = "";
        setOtp(newOtp);
      }
    }
  };

  const handleVerify = () => {
    // Implement verification logic
    console.log("Verifying OTP:", otp.join(""));
  };

  const handleFocus = () => {
    // Place cursor at the end of the input when focusing
    if (inputRef.current) {
      const end = inputRef.current.value.length;
      inputRef.current.setSelectionRange(end, end);
    }
  };

  return (
    <div className="flex h-screen w-full">
      {/* Left side with logo and background */}
      <div className=" hidden lg:w-1/3 md:block">
        <img
          src={loginImg}
          alt="More Logo"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side with OTP verification form */}
      {/* <div className="w-full md:w-1/2 lg:w-4/6 flex items-center flex-col justify-center p-6"> */}
      <div className="w-full md:w-1/2 lg:w-4/6 flex items-center flex-col justify-center px-6 sm:px-10 lg:px-16 py-8">
        <div className="max-w-md w-full">
          {/* Illustration */}
          <div className="flex justify-center mb-6">
            <img src={PwdImg} alt="OTP Verification" className="h-48" />
          </div>

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-3">
            Set New Password
          </h2>

          <div className="flex flex-col w-full max-w-md">
            <label className="text-gray-700 text-sm font-bold mb-2">
              New Password:
            </label>
            <div className="relative w-full">
              {/* Hidden input field that captures user input */}
              <input
                ref={inputRef}
                type="text"
                maxLength="6"
                value={otp.join("")}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onFocus={handleFocus}
                className="w-full h-12 px-4 rounded-lg border border-gray-200 bg-gray-50 "
                style={{ caretColor: "transparent" }}
              />

              {/* Visible dots showing the state of each digit */}
              <div className="absolute inset-3 flex items-center pointer-events-none">
                <div className="flex space-x-4">
                  {otp.map((digit, index) => (
                    <div
                      key={index}
                      className={`w-3 h-3 rounded-full ${
                        digit ? "bg-gray-400" : "bg-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="absolute right-6 top-3 "
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <PiEyeSlash size={24} /> : <PiEye size={24} />}
              </button>
            </div>
          </div>

          <div className="flex flex-col w-full max-w-md mb-6 mt-3">
            <label className="text-gray-700 text-sm font-bold mb-2">
              Confirm Password:
            </label>
            <div className="relative w-full">
              {/* Hidden input field that captures user input */}
              <input
                ref={inputRef}
                type="text"
                maxLength="6"
                value={otp.join("")}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onFocus={handleFocus}
                className="w-full h-12 px-4 rounded-lg border border-gray-200 bg-gray-50 "
                style={{ caretColor: "transparent" }}
              />

              {/* Visible dots showing the state of each digit */}
              <div className="absolute inset-3 flex items-center pointer-events-none">
                <div className="flex space-x-4">
                  {otp.map((digit, index) => (
                    <div
                      key={index}
                      className={`w-3 h-3 rounded-full ${
                        digit ? "bg-gray-400" : "bg-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="absolute right-6 top-3 "
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <PiEyeSlash size={24} /> : <PiEye size={24} />}
              </button>
            </div>
          </div>

          <Link to="" className="flex  justify-center ">
            <button
              onClick={handleVerify}
              className="w-full  py-3 bg-[#B71B36] text-white rounded-md hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 mb-4 font-bold"
            >
              Set Password
            </button>
          </Link>

          <div className=" text-center mb-1">
            <Link to="/" className="text-red-600 font-bold">
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PwdGenaretPage;
