import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import dropDown from "../../../assets/dropDown.svg";
import plus from "../../../assets/plus.svg"; // Assuming you have a plus icon

const Reports = () => {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0); // Track current User index

  // Sample User data
  const [Users, setUsers] = useState([
    {
      UserName: "John Doe",
      MobileNumber: "+922 23784 3847",
      CustomerAddress: "24,  Street Name, City",
      Quantity: "24",
      Status: "Completed",
      PaidAmount: "$100",
      TotalAmount: "$100",
      OrderDetails: "Some details about the order.",
      SelectProduct: "Product 1", // Assuming a default product is selected
    },
  ]);

  // Handle field changes for the User
  const updateUserField = (field, value) => {
    setUsers((prevUsers) =>
      prevUsers.map((User, index) =>
        index === currentIndex ? { ...User, [field]: value } : User
      )
    );
  };

  const [dropdowns, setDropdowns] = useState({
    Status: false,
    SelectProduct: false,
  });

  const selectDropdownItem = (key, value) => {
    setUsers((prevUsers) =>
      prevUsers.map((User, index) =>
        index === currentIndex ? { ...User, [key]: value } : User
      )
    );
    setDropdowns((prev) => ({ ...prev, [key]: false })); // Close the dropdown after selection
  };

  const toggleDropdownVisibility = (key) => {
    setDropdowns((prevDropdowns) => ({
      ...prevDropdowns,
      [key]: !prevDropdowns[key],
    }));
  };

  const handleSelection = (key, value) => {
    selectDropdownItem(key, value);
  };

  const handleChange = (field, value) => {
    updateUserField(field, value);
  };

  const validateAndSubmitForm = () => {
    const User = Users[currentIndex]; // Get the current User to validate
    if (
      !User.UserName ||
      !User.MobileNumber ||
      !User.CustomerAddress ||
      !User.Status ||
      !User.PaidAmount ||
      !User.OrderDetails
    ) {
      alert("Please fill all required fields");
      return;
    }
    // Proceed with the form submission logic
    alert("User information submitted successfully!");
    navigate("/order-recieve");
  };

  const addProduct = () => {
    // Sample logic for adding more products (you can extend this)
    const newProduct = {
      SelectProduct: "New Product",
      CustomerAddress: "1", // default quantity
      PaidAmount: "$200", // example amount
      TotalAmount: "$200",
    };
    setUsers((prevUsers) => [...prevUsers, newProduct]);
  };

  const dropdownItems = {
    Status: ["Completed", "Pending", "Closed"],
    SelectProduct: ["Product 1", "Product 2", "Product 3"],
  };

  const goBackToUserPage = () => {
    navigate("/order-recieve");
  };

  return (
    <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-1">
      <div className="heading flex gap-4 items-center bg-white py-4 px-4">
        <img
          onClick={goBackToUserPage}
          src={LeftArrow}
          alt="Back"
          className="size-10 font-bold cursor-pointer"
        />
        <h1 className="text-3xl my-4 font-[500]">Edit Order Details</h1>
      </div>
      <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
        {/* User Name */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">User Name</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="UserName"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="User Name"
                value={Users[currentIndex].UserName}
                onChange={(e) => updateUserField("UserName", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Phone Number */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Mobile Number</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="MobileNumber"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Phone Number"
                value={Users[currentIndex].MobileNumber}
                onChange={(e) => updateUserField("MobileNumber", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Customer Address</h2>
            <div className="relative w-full">
              <input
                type="text"
                id="CustomerAddress"
                className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[70vw]"
                placeholder="Email"
                value={Users[currentIndex].CustomerAddress}
                onChange={(e) => updateUserField("CustomerAddress", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="flex flex-wrap items-center justify-between gap-11 px-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-medium text-lg capitalize">Status</h2>
            <div className="relative w-full">
              <button
                onClick={() => toggleDropdownVisibility("Status")}
                className="w-[70vw] border border-gray-300 rounded-sm px-4 py-5 flex justify-between items-center"
              >
                <span className="px-3">{Users[currentIndex].Status || "Select Status"}</span>
                <img src={dropDown} alt="Dropdown Icon" />
              </button>
              {dropdowns.Status && (
                <div className="absolute right-0 z-10 mt-1 bg-white border border-gray-300 rounded-md shadow-lg w-[20vw]">
                  {dropdownItems.Status.map((item) => (
                    <div
                      key={item}
                      className="w-full p-2 hover:bg-gray-100 cursor-pointer text-center"
                      onClick={() => handleSelection("Status", item)}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className="flex flex-wrap items-center gap-11 px-6">
            {/* Product Category Selection */}
            <div className="flex flex-col gap-2">
              <h2 className="font-medium text-lg capitalize">Select Products</h2>
              <div className="relative w-full flex gap-3 items-center">
                <button
                  onClick={() => toggleDropdownVisibility("SelectProduct")}
                  className="w-[45vw] border border-gray-300 rounded-sm px-4 py-5 flex justify-between items-center"
                >
                  <span className="px-3">{Users[currentIndex].SelectProduct || "Select Category"}</span>
                  <img src={dropDown} alt="Dropdown Icon" className="w-4 h-4" />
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

            {/* Quantity */}
            <div className="flex flex-col gap-2">
              <h2 className="font-medium text-lg capitalize">Quantity</h2>
              <div className="relative w-full flex gap-3 items-center">
                <input
                  type="text"
                  id="Quantity"
                  className="px-4 py-5 placeholder-gray-300 border border-gray-400 rounded-sm w-[10vw]"
                  placeholder="Quantity"
                  value={Users[currentIndex].Quantity}
                  onChange={(e) => handleChange("Quantity", e.target.value)} // Handle Quantity change
                />
              </div>
            </div>

            {/* Amount */}
            <div className="flex flex-col gap-2">
              <h2 className="font-medium text-lg capitalize">Amount</h2>
              <div className="relative w-full px-4 py-5">
                <p className="text-lg font-[600]">${Users[currentIndex].PaidAmount || "0"}</p> {/* Dynamically show paid amount */}
              </div>
            </div>
          </div>
        ))}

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
                value={Users[currentIndex].AmountPaid}
                onChange={(e) => handleChange("AmountPaid", e.target.value)}
              />
            </div>
          </div>
        </div>
        {/* Add Payment Button */}
        <div className="flex">
          <button className="flex gap-2 rounded-lg w-fit mb-3 mx-7" onClick={addProduct}>
            <img src={plus} alt="Add" className="w-3" />
            <span className="font-medium text-[#c02727] text-sm">Add More Payment</span>
          </button>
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
            onClick={validateAndSubmitForm}
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
