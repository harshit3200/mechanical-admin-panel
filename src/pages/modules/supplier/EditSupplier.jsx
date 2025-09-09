import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import dropDown from "../../../assets/dropDown.svg";
import plus from "../../../assets/plus.svg";

const EditSupplier = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0); // Track current Supplier index

  // Sample Supplier data (array of suppliers)
  const [suppliers, setSuppliers] = useState([
    {
      SupplierName: "John Doe",
      SelectProduct: "",
      Quantity: "4",
      Tax: "10%",
      ShippingFee: "$100",
      TotalAmount: "$1799", // Static initial value
      AmountPaid: "$799",
      PendingAmount: "$1000",
    },
  ]);

  // Update the field in the current supplier
  const handleChange = (field, value) => {
    setSuppliers((prevSuppliers) =>
      prevSuppliers.map((supplier, index) =>
        index === currentIndex ? { ...supplier, [field]: value } : supplier
      )
    );
  };

  const [dropdowns, setDropdowns] = useState({
    Category: false,
  });

  const handleSelection = (key, value) => {
    setSuppliers((prevSuppliers) =>
      prevSuppliers.map((supplier, index) =>
        index === currentIndex ? { ...supplier, [key]: value } : supplier
      )
    );
    setDropdowns({ ...dropdowns, [key]: false });
  };

  const [selections, setSelections] = useState({
    Category: "Select Category",
  });

  const toggleDropdown = (key) => {
    setDropdowns({ ...dropdowns, [key]: !dropdowns[key] });
  };

  // Function to calculate Total Amount dynamically
  const calculateTotalAmount = (supplier) => {
    const quantity = parseInt(supplier.Quantity) || 0; // Ensure it's a number
    const shippingFee = parseFloat(supplier.ShippingFee.replace('$', '')) || 0; // Remove '$' symbol
    const taxRate = parseFloat(supplier.Tax.replace('%', '')) || 0; // Remove '%' symbol

    const productPrice = 500; // Example static price per product (you can replace this with actual logic)
    const subtotal = productPrice * quantity + shippingFee; // Basic subtotal calculation

    const taxAmount = (subtotal * taxRate) / 100; // Calculate tax
    const totalAmount = subtotal + taxAmount; // Total amount with tax

    return totalAmount.toFixed(2); // Return as a string with 2 decimal points
  };

  const handleSubmit = () => {
    const supplier = suppliers[currentIndex]; // Get the current Supplier to validate
    const totalAmount = calculateTotalAmount(supplier); // Calculate the dynamic Total Amount
    if (
      !supplier.SupplierName ||
      !supplier.SelectProduct ||
      !supplier.Quantity ||
      !supplier.Tax ||
      !supplier.ShippingFee ||
      !totalAmount ||
      !supplier.AmountPaid ||
      !supplier.PendingAmount
    ) {
      alert("Please fill all required fields");
      return;
    }

    // Update the total amount dynamically before submitting
    handleChange("TotalAmount", `$${totalAmount}`);

    // Proceed with the form submission logic
    alert("Supplier submitted successfully!");
  };

  const dropdownItems = {
    Category: ["Category 1", "Category 2", "Category 3"],
  };

  const goToSupplierList = () => {
    navigate("/supplier-list"); // Redirect to supplier list page
  };

  return (
    <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <NavLink to={'/supplier'}>
        <img
          src={LeftArrow}
          alt=""
          className="size-10 font-bold cursor-pointer"
        />
        </NavLink>
        <h1 className="text-3xl my-4 font-[500]">Edit Supplier</h1>
      </div>
      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        {/* Supplier Name */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-xl capitalize">Supplier Name</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="SupplierName"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Supplier Name"
                value={suppliers[currentIndex].SupplierName}
                onChange={(e) => handleChange("SupplierName", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Supplier Category Dropdown */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-xl capitalize">Select Product</h2>
            <div className="relative w-full">
              <button
                onClick={() => toggleDropdown("Category")}
                className="min-w-[70vw] border border-gray-300 rounded-sm px-4 py-5 flex justify-between items-center"
              >
                <span className="px-3">
                  {suppliers[currentIndex].SelectProduct || "Select Category"}
                </span>
                <img src={dropDown} alt="Dropdown Icon" />
              </button>
              {dropdowns.Category && (
                <div className="absolute right-0 z-10 mt-1 bg-white border border-gray-300 rounded-md shadow-lg w-[20vw]">
                  {dropdownItems.Category.map((item) => (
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
              <div className="flex">
                <button className="flex gap-2 rounded-lg w-fit my-3">
                  <img src={plus} alt="Add" className="w-3" />
                  <span className="font-medium text-[#c02727] text-sm">
                    Add More Products
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quantity */}
        <div className="flex flex-wrap items-center justify-between px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-xl capitalize">Quantity</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="Quantity"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Quantity"
                value={suppliers[currentIndex].Quantity}
                onChange={(e) => handleChange("Quantity", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Tax */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-xl capitalize">Tax</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="Tax"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Tax"
                value={suppliers[currentIndex].Tax}
                onChange={(e) => handleChange("Tax", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Shipping Fee */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-xl capitalize">Shipping Fee</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="ShippingFee"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Shipping Fee"
                value={suppliers[currentIndex].ShippingFee}
                onChange={(e) => handleChange("ShippingFee", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Total Amount (Dynamic Calculation) */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-xl capitalize">Total Amount</h2>
            <div className="relative w-full">
              <p className="text-lg font-[400] mx-4">
                ${calculateTotalAmount(suppliers[currentIndex])}
              </p>
            </div>
          </div>
        </div>

        {/* Amount Paid */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-xl capitalize">Amount Paid</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="AmountPaid"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Enter Amount Paid"
                value={suppliers[currentIndex].AmountPaid}
                onChange={(e) => handleChange("AmountPaid", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Pending Amount */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-xl capitalize">Pending Amount</h2>
            <div className="relative w-full">
              <p className="text-lg font-[400] mx-4">
                {suppliers[currentIndex].PendingAmount}
              </p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex gap-24 my-2 items-center mx-6">
          <button
            className="bg-[#c02727] text-[#ffffff] px-16 py-2 rounded-md font-[500] text-md"
            onClick={handleSubmit}
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditSupplier;
