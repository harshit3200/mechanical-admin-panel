import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import loginimg from "../../assets/Loginbg.png";
import LoginIllustrator from "../../assets/Login-Illustrator.png";
import { PiEye, PiEyeSlash } from "react-icons/pi";
import { Link } from "react-router-dom";

const Login = () => {
  const navigate=useNavigate()
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const goToDashboard =()=>{
    navigate('/customer')
  }

  return (
    <div className="flex flex-col md:flex-row h-screen w-full ">
      {/* Left Side - Image Section */}
      <div className="hidden lg:w-1/2 md:block">
        <img
          src={loginimg}
          alt="More Logo"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full md:w-1/2 lg:w-4/6 flex flex-col justify-center items-center px-6 sm:px-4 lg:px-16 py-4 ">
        <div className="w-full max-w-md">
          <div className="flex justify-center mb-2">
            <img
              src={LoginIllustrator}
              alt="Login Illustration"
              className="h-40 w-48 sm:h-48 sm:w-52"
            />
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold text-center">
            Login to Admin Panel
          </h2>
          <p className="text-gray-500 mb-4 text-center text-sm sm:text-base">
            Please enter your email and password to continue
          </p>

          <div className="w-full">
            <label className="block font-bold text-gray-700 mb-2 text-sm sm:text-base">
              Email Address:
            </label>
            <input
              type="email"
              placeholder="example@more.com"
              className="w-full p-3 border border-gray-300 rounded-lg mb-2 bg-[#FFFAFB]"
            />

            <div className="flex justify-end items-center mb-2">
              <Link to="/otpgenaret" className="text-red-600 text-sm">
                Forgot Password?
              </Link>
            </div>

            <div className="mb-4 relative">
              <label className="block font-bold text-gray-700 mb-2 text-sm sm:text-base">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 bg-[#FFFAFB]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="absolute right-6 top-12 "
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <PiEyeSlash size={24} /> : <PiEye size={24} />}
              </button>
            </div>

            <div className="flex items-center mb-6">
              <input type="checkbox" id="remember" className="mr-2" />
              <label
                htmlFor="remember"
                className="text-gray-700 text-sm sm:text-base"
              >
                Remember Password
              </label>
            </div>

            <button onClick={goToDashboard} className="w-full bg-[#B71B36] text-white py-3 rounded-lg mb-4 hover:bg-[#a01830] transition-colors">
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
