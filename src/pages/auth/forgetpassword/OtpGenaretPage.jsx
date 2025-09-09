import React from "react";
import loginImg from "../../../assets/Loginbg.png";
import LoginIllustrator from "../../../assets/Login-Illustrator.png";

import { Link } from "react-router-dom";

const OtpGenaretPage = () => {
  return (
    <>
      <div className="flex flex-col md:flex-row h-screen w-full ">
        {/* Left Side */}
        {/* Left Side */}
        <div className="hidden lg:w-1.7/2 md:block">
          {/* <div className="bg-cream p-10 rounded-full flex items-center justify-center"> */}
          <img
            src={loginImg}
            alt="More Logo"
            className="w-full h-full object-cover"
          />
          {/* </div> */}
        </div>

        {/* Right Side */}
        <div className=" w-full md:w-1/2 lg:w-4/6 flex items-center flex-col justify-center px-6 sm:px-10 lg:px-16 py-8">
          <div className="max-w-md w-full text-center items-center">
            <div className="flex justify-center mb-2">
              <img
                src={LoginIllustrator}
                alt="Login Illustration"
                className="h-40 w-48 sm:h-48 sm:w-52"
              />
            </div>

            <h2 className="text-2xl font-semibold text-center">
              Forgot Password?
            </h2>
            <p className="text-[#D9D9D9] mb-2 text-center">
              Please enter your registered email to reset password
            </p>

            <div className="w-full mt-4">
              <label className="flex font-bold text-gray-700 mb-2">
                Email Address:
              </label>
              <input
                type="email"
                placeholder="example@more.com"
                className="w-full p-3 border border-gray-300 rounded-lg mb-2 bg-[#FFFAFB]"
              />

              <div className="flex justify-center py-3">
                <Link
                  to="/otpverification"
                  className="w-full text-center items-center bg-[#B71B36] text-white py-3 rounded-lg mb-2 font-medium"
                >
                  <button className="">
                    Send OTP
                  </button>
                </Link>
              </div>

              <div className=" text-center mb-1">
                <Link to="/" className="text-red-600">
                  Back to Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OtpGenaretPage;
