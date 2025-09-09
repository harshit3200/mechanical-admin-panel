import React from "react";

const ReferAndEarn = () => {
  const orderData = [
    {
      id: 1,
      date: "10/02/2025",
      user: {
        name: "CHHAYABEN PATEL",
        email: "chaya.patel@gmail.com",
        mobile: "9974706373",
      },
      point: 2000,
    },
    {
      id: 2,
      date: "10/02/2025",
      user: {
        name: "CHHAYABEN PATEL",
        email: "chaya.patel@gmail.com",
        mobile: "9974706373",
      },
      point: 100,
    },
    {
      id: 3,
      date: "10/02/2025",
      user: {
        name: "RAJESH SOLANKI",
        email: "rajesh.solanki@hotmail.com",
        mobile: "9974716373",
      },
      point: 3000,
    },

    {
      id: 4,
      date: "10/02/2025",
      user: {
        name: "CHHAYABEN PATEL",
        email: "chaya.patel@gmail.com",
        mobile: "9974706373",
      },
      point: 500,
    },
    {
      id: 5,
      date: "10/02/2025",
      user: {
        name: "CHHAYABEN PATEL",
        email: "chaya.patel@gmail.com",
        mobile: "9974706373",
      },
      point: 2500,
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
                <input type="text" className="border p-2 rounded" />
              </div>
            </div>
          </div>

          <div className="bg-white p-8">
            {/* Orders Table */}
            <div className="overflow-x-auto bg-white rounded-lg shadow">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-[#D9D9D9]">
                    <th className="py-3 px-4 text-left">SL. No</th>
                    <th className="py-3 px-4 text-left">User Details</th>
                    <th className="py-3 px-4 text-left">Points</th>
                    <th className="text-left">Block User</th>
                  </tr>
                </thead>
                <tbody>
                  {orderData.map((order, index) => (
                    <tr
                      key={index}
                      className=" hover:bg-gray-50 odd:bg-[#FFFAFB] even:bg-[#FFFFFF]"
                    >
                      <td className="py-4 px-4">{order.id}</td>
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
                      <td className="py-4 px-4">{order.point}</td>
                      <td className="">
                        <button className="flex items-center text-white px-10 py-1 border rounded-md bg-[#B71B36]">
                          Block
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
                Showing 1 to 5 of 5 Entries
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

export default ReferAndEarn;
