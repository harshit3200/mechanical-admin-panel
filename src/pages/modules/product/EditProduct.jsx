import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import dropDown from "../../../assets/dropDown.svg";
import plus from "../../../assets/plus.svg";
import ViewImg from "../../../assets/ViewImg.svg";

const Reports = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0); // Track current Product index

  // Sample Product data
  const [Products, setProducts] = useState([
    {
      ProductName: "",
      ProductCategory: "",
      ProductDescription: "",
      Price: "",
      Discount: "",
    },
  ]);

  const handleChange = (field, value) => {
    setProducts((prevProducts) =>
      prevProducts.map((Product, index) =>
        index === currentIndex ? { ...Product, [field]: value } : Product
      )
    );
  };

  const [dropdowns, setDropdowns] = useState({
    Product: false,
  });

  const handleSelection = (key, value) => {
    setProducts((prevProducts) =>
      prevProducts.map((Product, index) =>
        index === currentIndex ? { ...Product, [key]: value } : Product
      )
    );
    setDropdowns({ ...dropdowns, [key]: false });
  };

  const [selections, setSelections] = useState({
    Product: "Select Product",
  });

  const toggleDropdown = (key) => {
    setDropdowns({ ...dropdowns, [key]: !dropdowns[key] });
  };

  const handleSubmit = () => {
    const Product = Products[currentIndex]; // Get the current Product to validate
    if (!Product.ProductName || !Product.ProductCategory || !Product.ProductDescription || !Product.Price || !Product.Discount) {
      alert("Please fill all required fields");
      return;
    }
    // Proceed with the form submission logic
    alert("Product submitted successfully!");
  };

  const dropdownItems = {
    Product: ["Product 1", "Product 2", "Product 3"],
  };

  const goToProduct =()=>{
    navigate('/product')
  }

  return (
    <div className=" min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <img onClick={goToProduct} src={LeftArrow} alt="" className="size-10 font-bold cursor-pointer" />
        <h1 className="text-3xl my-4 font-[500]">Edit Product</h1>
      </div>
      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        {/* First row */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Product Name</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="ProductName"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Product Name"
                value={Products[currentIndex].ProductName}
                onChange={(e) => handleChange("ProductName", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Second row */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Product Category</h2>
            <div className="relative w-full">
              <button
                onClick={() => toggleDropdown("Product")}
                className="min-w-[70vw] border border-gray-300 rounded-sm px-4 py-5 flex justify-between items-center"
              >
                <span className="px-3">{Products[currentIndex].ProductCategory || "Select Category"}</span>
                <img src={dropDown} alt="Dropdown Icon" />
              </button>
              {dropdowns.Product && (
                <div className="absolute right-0 z-10 mt-1 bg-white border border-gray-300 rounded-md shadow-lg w-[20vw]">
                  {dropdownItems.Product.map((item) => (
                    <div
                      key={item}
                      className="w-full p-2 hover:bg-gray-100 cursor-pointer text-center"
                      onClick={() => handleSelection("ProductCategory", item)}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Product Description</h2>
            <div className="relative w-full">
              <textarea
                id="ProductDescription"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw] h-[20vh]"
                placeholder="Enter Product Description"
                value={Products[currentIndex].ProductDescription}
                onChange={(e) => handleChange("ProductDescription", e.target.value)}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Price</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="Price"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Price"
                value={Products[currentIndex].Price}
                onChange={(e) => handleChange("Price", e.target.value)}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Discount</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="Discount"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Discount"
                value={Products[currentIndex].Discount}
                onChange={(e) => handleChange("Discount", e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Image/Video</h2>
            <div className="relative w-full flex">
              <div className="left flex flex-col">
                <input
                  type="file"
                  id="Image/Video"
                  className="px-4 py-3 border border-gray-400 rounded-sm w-[60vw]"
                  placeholder="Enter Image/Video"
                />
                <div className="flex">
                  <button className="flex gap-2 rounded-lg w-fit my-3">
                    <img src={plus} alt="Add" className="w-3" />
                    <span className="font-medium text-[#c02727] text-sm">Add More Image/Video</span>
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <img src={ViewImg} alt="" className="" />
              </div>
            </div>
          </div>
        </div>


        {/* Buttons Here */}
        <div className="flex gap-24 my-2 items-center mx-6">
          <button
            className="bg-[#c02727] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg"
            onClick={handleSubmit}
          >
            Add Product
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
