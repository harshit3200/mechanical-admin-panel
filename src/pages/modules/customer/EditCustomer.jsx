import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MoveLeft } from 'lucide-react';
import profileImg from '../../../assets/profileImg.png'

const EditCustomer = ({onClose}) => {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState({
    fullName: "",
    phoneNumber: "",
    address: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  const handleImageChange = (e) => {
    setCustomer({ ...customer, image: e.target.files[0] });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Customer Data:", customer);
    // Handle form submission logic
  };

  return (
    <div className="">
      {/* Header */}
      <div className="p-4 bg-white shadow-xs rounded-sm  items-center mb-3 flex gap-2 py-3" >
        <button onClick={ onClose} className="cursor-pointer text-lg mr-3 rounded-full border-2 p-1">
          <MoveLeft />
          
        </button>
        <p className="lg:text-2xl md:text-xl text-sm font-semibold">View Customer Info</p>
      </div>
      <div className="bg-white p-4">
        <img src={profileImg} alt="" className="lg:size-40 md:size-30 size-25 my-5 mx-4"/>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">Profile Photo (Optional)</label>
              <input
                type="file"
                name="fullName"
                placeholder="Enter Full Name"
                value={customer.fullName}
                onChange={handleChange}
                className="w-full p-4 border lg:text-xl md:text-xl text-sm border-gray-300 rounded"
                required
              />
            </div>
            <div>
              <label className="block font-medium lg:textxl md:text-xl text-sm mb-2">Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter Full Name"
                value={customer.fullName}
                onChange={handleChange}
                className="w-full p-4 border lg:text-xl md:text-xl text-sm border-gray-300 rounded"
                required
              />
            </div>

            <div>
              <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">Userid</label>
              <input
                type="tel"
                name="phoneNumber"
                placeholder="Enter Phone Number"
                value={customer.phoneNumber}
                onChange={handleChange}
                className="w-full p-4 border lg:text-xl md:text-xl text-sm border-gray-300 rounded"
                required
              />
            </div>
            <div>
              <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">MPIN</label>
              <input
                type="tel"
                name="phoneNumber"
                placeholder="Enter Phone Number"
                value={customer.phoneNumber}
                onChange={handleChange}
                className="w-full p-4 border lg:text-xl md:text-xl text-sm border-gray-300 rounded"
                required
              />
            </div>

            <div>
              <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">Address</label>
              <input
                type="text"
                name="address"
                placeholder="Enter Address"
                value={customer.address}
                onChange={handleChange}
                className="w-full p-4 border lg:text-xl md:text-xl text-sm border-gray-300 rounded"
                required
              />
            </div>
            <div>
              <label className="block font-medium lg:text-xl md:text-xl text-sm mb-2">Aadhar Number</label>
              <input
                type="text"
                name="address"
                placeholder="0000 0000 0000"
                value={customer.address}
                onChange={handleChange}
                className="w-full p-4 border lg:text-xl md:text-xl text-sm border-gray-300 rounded"
                required
              />
            </div>

            
            <div>
              <img src="" alt="aadhar img" />
              <img src="" alt="img" />
            </div>

            

            <button
              type="submit"
              className="w-[200px] cursor-pointer bg-[#B71B36] text-white py-2 rounded hover:bg-red-700"
            >
              Add Customer
            </button>
          </form>
      </div>
    </div>
  );
};

export default EditCustomer;
