import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import verificationimg from "../../../assets/otp-Illustrator.png";
import loginImg from "../../../assets/Loginbg.png";
const OTPVerification = () => {
  const [timer, setTimer] = useState(59);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRef = useRef(null);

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


  const resendOtp = () => {
    // Reset OTP fields
    setOtp(["", "", "", "", "", ""]);
    // Reset timer
    setTimer(59);
    // Focus the first input
    inputRef.current[0].focus();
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
      <div className=" hidden lg:w-1.7/2 md:block">
        <img
          src={loginImg}
          alt="More Logo"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side with OTP verification form */}
      <div className="w-full md:w-1/2 lg:w-4/6 flex items-center flex-col justify-center p-6">
        <div className="max-w-md w-full">
          {/* Illustration */}
          <div className="flex justify-center mb-6">
            <img
              src={verificationimg}
              alt="OTP Verification"
              className="h-48"
            />
          </div>

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-3">
            Verify OTP
          </h2>
          <p className="text-center text-gray-500 mb-6">
            We have sent an OTP on example@more.com
          </p>

          <div className="flex flex-col w-full max-w-md">
            <label className="text-gray-700 text-sm font-medium mb-2">
              Enter OTP:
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
                className="w-full h-12 px-4 rounded-lg border border-gray-200 bg-[#FFFAFB]"
                style={{ caretColor: "transparent" }}
              />

              {/* Visible dots showing the state of each digit */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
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
            </div>
          </div>

          <div className="flex justify-between items-center mb-6 mt-2">
            <div className="text-sm">
              {timer > 0 ? (
                <span className="text-gray-600">
                  00:{timer < 10 ? `0${timer}` : timer}
                </span>
              ) : (
                <button
                  onClick={resendOtp}
                  className="text-red-700 hover:text-red-800"
                >
                  Resend OTP
                </button>
              )}
            </div>
          </div>
          <Link to="/PwdGenaretPage">
            <button
              onClick={handleVerify}
              className="w-full py-3 bg-[#B71B36] text-white rounded-md hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 mb-4"
            >
              Verify
            </button>
          </Link>

          <div className=" text-center mb-1">
            <Link to="/" className="text-red-600">
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;
