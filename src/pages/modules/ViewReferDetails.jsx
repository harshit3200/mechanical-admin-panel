import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LeftArrow from "../../assets/LeftArrow.svg";
import ViewImg from "../../assets/ViewImg.svg";

const Reports = () => {
  const navigate = useNavigate();

  const goBack=()=>{
    navigate('/refer-and-earn')
  }

  return (
    <div className="mx-auto container min-w-[75vw] flex flex-col gap-4 py-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <img onClick={goBack} src={LeftArrow} alt="" className="size-10 font-bold cursor-pointer" />
        <h1 className="text-3xl my-4 font-[500]">View Details</h1>
      </div>
      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-2 py-4 flex flex-col gap-6">
        {/* First row */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
        <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
            <h2 className="font-semibold text-xl capitalize">User Details</h2>
            <div className="relative w-full">
            <p className="text-lg my-4 font-[400] mx-4">CHHAYABEN PATEL</p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-semibold text-xl capitalize">Total Points</h2>
            <div className="relative w-full">
            <p className="text-lg my-4 font-[400] mx-4">2000</p>
            </div>
          </div>
        </div>
        </div>

        {/* Description */}
        <div className="flex flex-wrap items-center justify-between px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-semibold text-xl capitalize">Redeem Points Request</h2>
            <div className="relative w-full">
            <p className="text-lg my-4 font-[400] mx-4">1000</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-semibold text-xl capitalize">Points Left</h2>
            <div className="relative w-full">
            <p className="text-lg my-4 font-[400] mx-4">1000</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-semibold text-xl capitalize">Amount Receive (100 Points = ₹10)</h2>
            <div className="relative w-full">
            <p className="text-lg mx-4 my-4 font-[400]">₹100</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-semibold text-xl capitalize">Account Details</h2>
            <div className="relative w-full">
            <p className="text-lg mx-4 mt-4 font-[400]">Bank Name: State Bank of India </p>
            <p className="text-lg mx-4 font-[400]">Account Number: 5467842187455 </p>
            <p className="text-lg mx-4 mb-4 font-[400]">IFSC: SBIN000000</p>
            </div>
          </div>
        </div>

        {/* Buttons Here */}
        <div className="flex gap-6 my-2 items-center mx-6">
        <button
            className="bg-[#c02727] text-[#ffffff] px-16 py-2 rounded-md font-[500] text-sm cursor-pointer"
          >
            Accept
          </button>
        <button 
            className="text-[#c02727] border bg-[#ffffff] px-16 py-2 rounded-md font-[500] text-sm cursor-pointer"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
