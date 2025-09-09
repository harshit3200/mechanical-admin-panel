import React from 'react';
import { MoveLeft } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const AddSupplier = () => {
  return (
    <div className=" min-h-screen p-6">
          {/* Header */}
<div className="p-4 bg-white shadow-xs rounded-sm mb-3 flex gap-2 " >
<button  className="cursor-pointer text-lg mr-3 rounded-full border-2 p-1  mb-4">
        <NavLink to={'/supplier'}>
        <MoveLeft />
        </NavLink>
        
      </button>
      <p className="text-2xl font-semibold">Add New Supplier</p>
</div>
      <form className="bg-white p-6 rounded-lg shadow-md space-y-4">
        <div>
          <label className="block text-lg font-medium">Supplier Name</label>
          <input
            type="text"
            placeholder="Enter Supplier Name"
            className="w-full p-3 border rounded-md focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-lg font-medium">Mobile Number</label>
          <input
            type="tel"
            placeholder="Enter Mobile Number"
            className="w-full p-3 border rounded-md focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-lg font-medium">Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            className="w-full p-3 border rounded-md focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-lg font-medium">Enter Product Name</label>
          <input
            type="text"
            placeholder="Enter Product Name"
            className="w-full p-3 border rounded-md focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-lg font-medium">Quantity</label>
          <input
            type="number"
            placeholder="Enter Quantity"
            className="w-full p-3 border rounded-md focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-lg font-medium">Price</label>
          <input
            type="number"
            placeholder="Enter Product Price"
            className="w-full p-3 border rounded-md focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="bg-[#B71B36] text-white px-4 py-2 rounded-md mt-4 hover:bg-green-600"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddSupplier;