import React, { useState } from "react";
import { FaArrowUp, FaArrowDown, FaReceipt } from "react-icons/fa";

import { Link } from "react-router-dom";

const OrderSummary = () => {
  const [activeSort, setActiveSort] = useState("Last 15 Days");

  const orderData = [
    {
      id: 1,
      date: "10/02/2025",
      user: {
        name: "CHHAYABEN PATEL",
        email: "chaya.patel@gmail.com",
        mobile: "9974706373",
      },
      totalAmount: 1741.2,
      paidAmount: 1741.2,
      pendingAmount: 0,
    },
    {
      id: 2,
      date: "10/02/2025",
      user: {
        name: "CHHAYABEN PATEL",
        email: "chaya.patel@gmail.com",
        mobile: "9974706373",
      },
      totalAmount: 300,
      paidAmount: 150,
      pendingAmount: 150,
    },
    {
      id: 3,
      date: "10/02/2025",
      user: {
        name: "RAJESH SOLANKI",
        email: "rajesh.solanki@hotmail.com",
        mobile: "9974716373",
      },
      totalAmount: 750,
      paidAmount: 500,
      pendingAmount: 250,
    },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Main Content */}
      <div className="flex-grow">
        {/* Content */}
        <div className="p-1">
          {/* Filter Section */}

          <div className="flex  p-4 bg-white shadow-xs rounded-sm text-center items-center mb-2">
            <h2 className="text-xl font-semibold">Order Summary</h2>
            <div className="flex justify-between text-center items-center ml-18">
              <div className="flex items-center justify-end">
                <label className="mr-2">Show</label>
                <select className="border p-1 rounded">
                  <option>10</option>
                  <option>25</option>
                  <option>50</option>
                </select>
                <span className="mx-4">Entries</span>
              </div>
              <div className="flex gap-2 items-center">
                <label>Search:</label>
                <input
                  type="text"
                  placeholder=""
                  className="border p-2 rounded"
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6  ">
              <StatsCard
                title="Total Outstanding Amount"
                value="$90,000"
                color="bg-[#1C84B8]"
              />
              <StatsCard
                title="Total Amount Received"
                value="$150,000"
                color="bg-[#1CB836]"
              />
              <StatsCard
                title="Total Order Processed"
                value="650"
                color="bg-[#B71B36]"
              />
            </div>

            {/* Sort Options */}
            <div className="mt-6 bg-white">
              <span className="font-medium mr-2">Sort by:</span>
              <button
                className={`px-4 py-2 rounded-md mr-2 ${
                  activeSort === "Last 15 Days"
                    ? "text-red-600 font-semibold"
                    : "text-gray-600"
                }`}
                onClick={() => setActiveSort("Last 15 Days")}
              >
                Last 15 Days
              </button>
              <button
                className={`px-4 py-2 rounded-md ${
                  activeSort === "Last 30 Days"
                    ? "text-red-600 font-semibold"
                    : "text-gray-600"
                }`}
                onClick={() => setActiveSort("Last 30 Days")}
              >
                Last 30 Days
              </button>
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto bg-white rounded-lg shadow">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-[#D9D9D9]">
                    <th className="py-3 px-4 text-left">SL. No</th>
                    <th className="py-3 px-4 text-left">Date</th>
                    <th className="py-3 px-4 text-left">User Details</th>
                    <th className="py-3 px-4 text-left">
                      <div className="flex items-center">
                        Total Amount
                        <div className="ml-1 flex flex-col">
                          <FaArrowUp className="h-3 w-3" />
                          <FaArrowDown className="h-3 w-3" />
                        </div>
                      </div>
                    </th>
                    <th className="py-3 px-4 text-left">
                      <div className="flex items-center">
                        Paid Amount
                        <div className="ml-1 flex flex-col">
                          <FaArrowUp className="h-3 w-3" />
                          <FaArrowDown className="h-3 w-3" />
                        </div>
                      </div>
                    </th>
                    <th className="py-3 px-4 text-left">
                      <div className="flex items-center">
                        Pending Amount
                        <div className="ml-1 flex flex-col">
                          <FaArrowUp className="h-3 w-3" />
                          <FaArrowDown className="h-3 w-3" />
                        </div>
                      </div>
                    </th>
                    <th className="py-3 px-4 text-left">Payment Slip (Tax)</th>
                  </tr>
                </thead>
                <tbody>
                  {orderData.map((order, index) => (
                    <tr
                      key={index}
                      className=" hover:bg-gray-50 odd:bg-[#FFFAFB] even:bg-[#FFFFFF]"
                    >
                      <td className="py-4 px-4">{order.id}</td>
                      <td className="py-4 px-4">{order.date}</td>
                      <td className="py-4 px-4">
                        <div>
                          <div className="font-medium">{order.user.name}</div>
                          <div className="text-sm text-gray-600">
                            Email: {order.user.email}
                          </div>
                          <div className="text-sm text-gray-600">
                            Mobile: {order.user.mobile}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        ${order.totalAmount.toFixed(1)}
                      </td>
                      <td className="py-4 px-4">
                        ${order.paidAmount.toFixed(1)}
                      </td>
                      <td className="py-4 px-4">${order.pendingAmount}</td>
                      <td className="py-4 px-4">
                        <button className="flex items-center text-amber-700">
                          <Link
                            to="/order-summary/invoice"
                            className="flex items-center"
                          >
                            <FaReceipt className="h-4 w-4 mr-1" />
                            View Slip
                          </Link>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination */}
            </div>

            <div className="px-4 py-4 flex items-center justify-between  ">
              <div className="text-sm text-gray-600">
                Showing 1 to 3 of 3 Entries
              </div>
              <div className="flex gap-2">
                <button className="px-6 py-2 border rounded hover:bg-gray-50 text-[#B71B36]">
                  Previous
                </button>
                <button className="px-4 py-2 bg-[#B71B36] text-white rounded ">
                  1
                </button>
                <button className="px-6 py-2 border rounded text-[#B71B36] hover:bg-gray-50">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper components

const StatsCard = ({ title, value, color }) => {
  return (
    <div className={`${color} text-white rounded-lg p-6 shadow-md`}>
      <h3 className="text-center text-lg font-medium mb-2">{title}</h3>
      <p className="text-center text-2xl font-bold">{value}</p>
    </div>
  );
};

export default OrderSummary;
