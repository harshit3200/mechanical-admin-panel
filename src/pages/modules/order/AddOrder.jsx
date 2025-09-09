import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import dropDown from "../../../assets/dropDown.svg";
import plus from "../../../assets/plus.svg";

const AddOrder = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0); // Track current Customer index

  // Sample Customer data, now including a list of products for each customer
  const [customers, setCustomers] = useState([
    {
      SelectCustomer: "",
      PhoneNumber: "",
      CustomerAddress: "",
      SelectProduct: "",
      AmountPaid: "",
      Discount: "",
      products: [
        { ProductName: "Product 1", Price: 50, Quantity: 1 },
        { ProductName: "Product 2", Price: 30, Quantity: 1 },
      ],
    },
  ]);

  // Handle field changes for the customer
  const handleChange = (field, value) => {
    setCustomers((prevCustomers) =>
      prevCustomers.map((customer, index) =>
        index === currentIndex ? { ...customer, [field]: value } : customer
      )
    );
  };

  const [dropdowns, setDropdowns] = useState({
    SelectProduct: false,
  });

  const handleSelection = (key, value) => {
    setCustomers((prevCustomers) =>
      prevCustomers.map((customer, index) =>
        index === currentIndex ? { ...customer, [key]: value } : customer
      )
    );
    setDropdowns({ ...dropdowns, [key]: false });
  };

  const [selections, setSelections] = useState({
    SelectProduct: "Select Category",
  });

  const toggleDropdown = (key) => {
    setDropdowns({ ...dropdowns, [key]: !dropdowns[key] });
  };

  // Function to add a new product for the customer
  const addProduct = () => {
    const newProduct = { ProductName: "", Price: 0, Quantity: 1 };
    setCustomers((prevCustomers) =>
      prevCustomers.map((customer, index) =>
        index === currentIndex ? { ...customer, products: [...customer.products, newProduct] } : customer
      )
    );
  };


  const handleSubmit = () => {
    const customer = customers[currentIndex]; // Get the current customer to validate
    if (
      !customer.SelectCustomer ||
      !customer.PhoneNumber ||
      !customer.CustomerAddress ||
      !customer.SelectProduct ||
      !customer.AmountPaid ||
      !customer.Discount
    ) {
      alert("Please fill all required fields");
      return;
    }
    // Proceed with the form submission logic
    alert("Customer information submitted successfully!");
    navigate('/order-recieve');
  };

  const dropdownItems = {
    SelectProduct: ["Electronics", "Clothing", "Books"],
  };

  const goToCustomer = () => {
    navigate('/order-recieve');
  };

  return (
    <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <img onClick={goToCustomer} src={LeftArrow} alt="" className="size-10 font-bold cursor-pointer" />
        <h1 className="text-3xl my-4 font-[500]">Add Order</h1>
      </div>
      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        {/* Customer Name */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Select Customer</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="SelectCustomer"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Select Customer"
                value={customers[currentIndex].SelectCustomer}
                onChange={(e) => handleChange("SelectCustomer", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Phone Number */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Phone Number</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="PhoneNumber"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Phone Number"
                value={customers[currentIndex].PhoneNumber}
                onChange={(e) => handleChange("PhoneNumber", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Customer Address */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Customer Address</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="CustomerAddress"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Customer Address"
                value={customers[currentIndex].CustomerAddress}
                onChange={(e) => handleChange("CustomerAddress", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Product Category Selection */}
        <div className="flex flex-wrap items-center  gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Select Products</h2>
            <div className="relative w-full flex gap-3 items-center">
              <button
                onClick={() => toggleDropdown("SelectProduct")}
                className="w-[45vw] border border-gray-300 rounded-sm px-4 py-5 flex justify-between items-center"
              >
                <span className="px-3">{customers[currentIndex].SelectProduct || "Select Category"}</span>
                <img src={dropDown} alt="Dropdown Icon" />
              </button>
              {dropdowns.SelectProduct && (
                <div className="absolute right-0 z-10 mt-1 bg-white border border-gray-300 rounded-md shadow-lg w-[20vw]">
                  {dropdownItems.SelectProduct.map((item) => (
                    <div
                      key={item}
                      className="w-full p-2 hover:bg-gray-100 cursor-pointer text-center"
                      onClick={() => handleSelection("SelectProduct", item)}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Quantity</h2>
            <div className="relative w-full flex gap-3 items-center">
              <input
                type="text"
                id="CustomerAddress"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[10vw]"
                placeholder="Quantity"
                value={customers[currentIndex].CustomerAddress}
                onChange={(e) => handleChange("CustomerAddress", e.target.value)}
              />
            </div>
          </div>
          <div className="flex flex-col gap-2 ">
            <h2 className="font-medium text-lg capitalize">Amount</h2>
            <div className="relative w-full flex gap-3 items-center">
              <div className="relative w-full  px-4 py-5">
                <p className="text-lg font-[600]">$0</p>
              </div>
            </div>
          </div>
        </div>

        {/* Add Products Button */}
        <div className="flex">
          <button className="flex gap-2 rounded-lg w-fit mb-3 mx-7" onClick={addProduct}>
            <img src={plus} alt="Add" className="w-3" />
            <span className="font-medium text-[#c02727] text-sm">Add More Products</span>
          </button>
        </div>

        <hr className="mx-auto bg-gray-200 w-[70vw]" />

        {/* Add checks */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6 p-4 md:w-[70vw] ">
          <div className="flex flex-col gap-2">
            <div className="relative w-full flex items-center gap-72">
              <label htmlFor="withoutTax" className="flex items-center">
                <input
                  type="checkbox"
                  id="withoutTax"
                  className="p-4 w-5 h-5"
                />
                <span className="pr-4 px-2 text-md font-semibold">Without Tax</span>
              </label>
            </div>
          </div>
        </div>

        {/* Total Amount */}
        <div className="flex flex-wrap items-center justify-end px-6 w-[70vw]">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Total Amount</h2>
            <div className="relative w-full">
              <p className="text-lg font-[600] mx-6">$500</p>
            </div>
          </div>
        </div>

        {/* Amount Paid */}
        <div className="flex flex-wrap items-center justify-between px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Amount Paid</h2>
            <div className="relative w-full">
              <input
                id="AmountPaid"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="$0"
                value={customers[currentIndex].AmountPaid}
                onChange={(e) => handleChange("AmountPaid", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Pending Amount */}
        <div className="flex flex-wrap items-center justify-between px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Pending Amount</h2>
            <div className="relative w-full">
              <p className="text-lg font-[600] mx-6">$500</p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex gap-24 my-2 items-center mx-6">
          <button
            className="bg-[#c02727] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg"
            onClick={handleSubmit}
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddOrder;
