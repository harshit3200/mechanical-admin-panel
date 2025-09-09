import React, { useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { FaPlus } from "react-icons/fa";
import { Share2 } from "lucide-react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { VscEye } from "react-icons/vsc";

const Supplier = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [orders] = useState([
      { id: 1, date: "10/02/2025", name: "Leslie Alexander", item: "Castrol 900ml Engine Oil", quantity: 10, totalAmount: 1741.2, paidAmount: 1241.2, pendingAmount: 0,},
      { id: 2, date: "10/02/2025", name: "Brooklyn Simmons", item: "Castrol 900ml Engine Oil", quantity: 30, totalAmount: 300, paidAmount: 150 ,pendingAmount: 150,},
      { id: 3, date: "10/02/2025", name: "Darlene Robertson", item: "Castrol 900ml Engine Oil", quantity: 20, totalAmount: 750, paidAmount: 500, pendingAmount: 124, },
    ]);

    const navigate = useNavigate();
    const { id } = useParams();
    console.log(id); // Check if the ID is correctly received

    const handleViewSupplier = (id) => {
      navigate(`/supplier/view/${id}`);
    };

    return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      <div>
        <div className="flex flex-col sm:flex-row justify-between p-4 bg-white shadow-xs rounded-sm items-center pb-4 mb-4">
          <h2 className="text-lg sm:text-xl font-semibold">Customer List</h2>
          <div className="flex flex-col sm:flex-row justify-between items-center mt-4">
            <div className="flex items-center mb-2 sm:mb-0">
              <label className="mr-2">Show</label>
              <select className="border p-1 rounded">
                <option>10</option>
                <option>25</option>
                <option>50</option>
              </select>
              <span className="mx-2 sm:mx-4">Entries</span>
            </div>
            <div className="flex gap-2 items-center">
              <label>Search:</label>
              <input
                type="text"
                className="border p-2 rounded"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <NavLink to={'/supplier-add'}>
            <button className="bg-[#B71B36] cursor-pointer text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-red-600">
              <FaPlus /> Add New Supplier
            </button>
          </NavLink>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-4">
          <div className="bg-[#1CB836] text-white p-4 sm:p-6 rounded-lg shadow-md text-center">
            <h2>Total Amount Paid</h2>
            <h3 className="text-xl sm:text-2xl font-semibold">$150,000</h3>
          </div>
          <div className="bg-[#1C84B8] text-white p-4 sm:p-6 rounded-lg shadow-md text-center">
            <h2>Total Outstanding Amount</h2>
            <h3 className="text-xl sm:text-2xl font-semibold">$90,000</h3>
          </div>
        </div>

        <div className="mb-4 text-left">
          <span className="mr-4 font-semibold">Sort by:</span>
          <button className="text-[#B71B36] font-semibold mr-4">Last 15 Days</button>
          <button className="font-semibold">Last 30 Days</button>
        </div>

        <div className="w-full max-h-[300px] sm:max-h-[500px] overflow-y-auto scrollbar-hide">
          <table className="w-full rounded-md overflow-hidden text-sm sm:text-base">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2 sm:p-4">SL. No</th>
                <th className="p-2 sm:p-4">Date</th>
                <th className="p-2 sm:p-4">Name</th>
                <th className="p-2 sm:p-4">Order Item</th>
                <th className="p-2 sm:p-4">Quantity</th>
                <th className="p-2 sm:p-4">Total Amount</th>
                <th className="p-2 sm:p-4">Paid Amount</th>
                <th className="p-2 sm:p-4">Pending Amount</th>
                <th className="p-2 sm:p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr
                  key={order.id}
                  className={index % 2 === 0 ? "bg-[#FFFAFB]" : "bg-white"}
                >
                  <td className="p-4 sm:p-8">{index + 1}</td>
                  <td className="p-4 sm:p-8">{order.date}</td>
                  <td className="p-4 sm:p-8">{order.name}</td>
                  <td className="p-4 sm:p-8">{order.item}</td>
                  <td className="p-4 sm:p-8">{order.quantity}</td>
                  <td className="p-4 sm:p-8">${order.totalAmount}</td>
                  <td className="p-4 sm:p-8">${order.paidAmount}</td>
                  <td className="p-4 sm:p-8">${order.pendingAmount}</td>
                  <td className="p-4 sm:p-8 flex md:mt-4.5 gap-3">
                   <NavLink to={'/supplier-edit'}>
                   <button className="text-red-500 cursor-pointer hover:text-red-700">
                      <FiEdit size={18} />
                    </button>
                   </NavLink>
                    <button onClick={() => handleViewSupplier(order.id)} className="text-red-500 cursor-pointer hover:text-red-700">
                      <VscEye size={18} />
                    </button>
                    <button className="text-red-500 cursor-pointer hover:text-red-700">
                      <FiTrash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center mt-2">
          <span className="mb-2 sm:mb-0">
            Showing 1 to {orders.length} of {orders.length} Entries
          </span>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded bg-[#B71B36] text-white hover:bg-red-600">Previous</button>
            <span className="px-3 py-1 rounded bg-gray-300">1</span>
            <button className="px-3 py-1 rounded bg-[#B71B36] text-white hover:bg-red-600">Next</button>
          </div>
        </div>

      </div>
  </div>
  );
};

export default Supplier;
