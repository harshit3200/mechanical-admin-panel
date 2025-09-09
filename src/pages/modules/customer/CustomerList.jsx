import React, { useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { FaPlus } from "react-icons/fa";
import AddCustomer from "./AddCustomer";
import EditCustomer from "./EditCustomer";
import CustomerOrderInfo from "./CustomerOrderInfo";
import { LuArrowUpDown } from "react-icons/lu";
import { VscEye } from "react-icons/vsc";


const customersData = [
  { id: 1, name: "Jane Cooper", userid: "RTESY", mpin: "4517  ", image: "https://randomuser.me/api/portraits/women/1.jpg" },
  { id: 2, name: "Devon Lane", userid: "RTESY", mpin: "4517  ", image: "https://randomuser.me/api/portraits/men/1.jpg" },
  { id: 3, name: "Jenny Wilson", userid: "RTESY", mpin: "4517  ", image: "https://randomuser.me/api/portraits/women/2.jpg" },
  { id: 4, name: "Savannah Nguyen", userid: "RTESY", mpin: "4517  ", image: "https://randomuser.me/api/portraits/women/3.jpg" },
  { id: 5, name: "Jacob Jones", userid: "RTESY", mpin: "4517  ", image: "https://randomuser.me/api/portraits/men/2.jpg" },
];

const CustomerList = () => {
  const [customers, setCustomers] = useState(customersData);
  const [searchQuery, setSearchQuery] = useState("");
  const [addCustomer, setAddCustomer] = useState(false);
  const [viewCustomer, setViewCustomer] = useState(null);
  // const [ViewCustomerOrder, setViewCustomerOrder] = useState(null);
  const [blockedUsers, setBlockedUsers] = useState({});

  const blockUserHandler = (id) => {
    setBlockedUsers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };


  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  console.log(blockedUsers);

  // add Customer
  if (addCustomer) {
    return <AddCustomer onClose={() => setAddCustomer(false)} />;
  }
  // view customer
  if (viewCustomer) {
    return <EditCustomer onClose={() => setViewCustomer(false)} />;
  }
  

  return (
    <div className="w-[100%]">
      <div className="flex lg:flex lg:flex-row flex-col justify-between p-4 bg-white shadow-xs rounded-sm items-center pb-4 mb-4 ">
        <h2 className="text-xl font-semibold ">Customer List</h2>
        <div className="flex justify-between items-center my-4">
          <div className="flex items-center">
            <label className="mr-2">Show</label>
            <select className="border p-1 rounded">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
            <span className="mx-4">Entries</span>
          </div>
          <div className="flex gap-2 items-center"><label>Search:</label>
            <input
              type="text"
              placeholder=""
              className="border p-2 rounded"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <button onClick={() => setAddCustomer(true)}
          className="bg-[#B71B36] text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-red-600 my-4 lg:my-0">
          <FaPlus /> Add New Customer
        </button>

      </div>  

      <div className="bg-white p-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full ">
              <div className="w-full max-h-[500px] overflow-auto md:max-w-150 sm:w-max-100 lg:max-w-full scrollbar-hide">
                <table className="w-full min-h-screen rounded-md overflow-hidden">
                  <thead className="bg-[#D9D9D9] ">
                    <tr>
                      <th className="p-4">SR.No</th>
                      <th className="p-4">Image</th>
                      <th className="p-4">Full Name</th>
                      <th className="p-4">UserId</th>
                      <th className="p-4">MPIN</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>
                  <tbody >
                  {filteredCustomers.map((customer, index) => (
                    <tr key={customer.id} className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] ">
                      <td className="p-4 text-center">{index+1}</td>
                      <td className="p-4">
                        <img
                          src={customer.image}
                          alt={customer.name}
                          className="w-15 h-15 rounded-full mx-auto"
                        />
                      </td>
                      <td className="p-4 text-center">{customer.name}</td>
                      
                      <td className="p-4 text-center">{customer.userid}</td>
                      <td className="p-4 truncate max-w-xs text-center">{customer.mpin}</td>
                      <td className="p-4 truncate max-w-xs justufy-center w-39">

                        <button
                          onClick={() => blockUserHandler(customer.id)}
                          className={`rounded w-[90%] ${blockedUsers[customer.id] ? "bg-[#B71B36] text-white" : "text-[#B71B36] border "
                            }`}
                        >
                          {blockedUsers[customer.id] ? "Unblock" : "Block"}
                        </button>
                      </td>
                <td className="p-4 flex justify-center h-20 items-center md:mt-4.5 gap-3">
                  <button onClick={() => setViewCustomer(true)} className="text-red-500 cursor-pointer hover:text-red-700">
                    <VscEye />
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
      
              {/* Pagination */}
              <div className="flex justify-between items-center mt-4">
                <span>Showing {filteredCustomers.length} of {customersData.length} Entries</span>
                <div className="flex gap-2">
                  <button className="border px-3 py-1 rounded bg-[#B71B36] text-white hover:bg-red-600">Previous</button>
                  <span className="border px-3 py-1 rounded bg-gray-300">1</span>
                  <button className="border px-3 py-1 rounded bg-[#B71B36] text-white hover:bg-red-600">Next</button>
                </div>
              </div>
      </div>    
    </div>
    
  );
};

export default CustomerList;