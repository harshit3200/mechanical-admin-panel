import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import ViewImg from "../../../assets/ViewImg.svg";

const Reports = () => {
  const navigate = useNavigate();

  const goToEditProduct=()=>{
    navigate('/product/editProduct')
  }
  const goToAdd=()=>{
    navigate('/product/addProduct')
  }

  return (
    <div className="mx-auto container min-w-[75vw] flex flex-col gap-4 py-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <img onClick={goToAdd} src={LeftArrow} alt="" className="size-10 font-bold cursor-pointer" />
        <h1 className="text-3xl my-4 font-[500]">View Product Details</h1>
      </div>
      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        {/* First row */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
        <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
            <h2 className="font-medium text-2xl capitalize">Product Name</h2>
            <div className="relative w-full">
            <p className="text-md my-4 font-[400]">View Product Details</p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-2xl capitalize">Product Category</h2>
            <div className="relative w-full">
            <p className="text-md my-4 font-[400]">View Product Details</p>
            </div>
          </div>
        </div>
        {/* img */}
        <div className="img items-center justify-center flex">
            <img src={ViewImg} alt="" className="" />
        </div>
        </div>

        {/* Description */}
        <div className="flex flex-wrap items-center justify-between px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-2xl capitalize">Product Description</h2>
            <div className="relative w-full">
            <p className="text-md my-4 font-[400] break-words">Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis ipsum facilis suscipit temporibus, a perspiciatis similique voluptates nihil illum ratione mollitia earum nemo, quos recusandae possimus delectus odit eligendi voluptatum quis laborum sequi? Error quisquam voluptatibus labore, aperiam dolor animi cumque aliquam itaque!</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-2xl capitalize">Price</h2>
            <div className="relative w-full">
            <p className="text-md my-4 font-[400]">$499</p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-2xl capitalize">Discount</h2>
            <div className="relative w-full">
            <p className="text-md my-4 font-[400]">10%</p>
            </div>
          </div>
        </div>

        {/* Buttons Here */}
        <div className="flex gap-6 my-2 items-center mx-6">
        <button onClick={goToEditProduct}
            className="text-[#c02727] border bg-[#ffffff] px-11 py-2 rounded-md font-[500] text-sm"
          >
            Edit Product
          </button>
          <button
            className="bg-[#c02727] text-[#ffffff] px-11 py-2 rounded-md font-[500] text-sm"
          >
            Delete Product
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
