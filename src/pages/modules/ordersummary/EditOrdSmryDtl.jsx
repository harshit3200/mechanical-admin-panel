import React from "react";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
const EditOrdSmryDtl = () => {
  const orderData = {
    user: {
      name: "Chhayaben Patel",
      email: "chaya.patel@gmail.com",
      mobile: "9974706373",
    },
    products: [
      {
        slNo: 1,
        category: "Engine Oil",
        productName: "Castrol 900ml",
        price: 499,
        discount: "10%",
        finalPrice: 449,
      },
      {
        slNo: 2,
        category: "Air Filter",
        productName: "Hero Air Filter",
        price: 299,
        discount: "5%",
        finalPrice: 284,
      },
      {
        slNo: 3,
        category: "Brake Shoes",
        productName: "Hero Brake Shoes",
        price: 799,
        discount: "5%",
        finalPrice: 759,
      },
    ],
    totalPrice: 1492,
    tax: 10,
    shippingFees: 100,
    total: 1741.2,
    paidAmount: 1741.2,
    pendingAmount: 0,
  };

  return (
    <div className="">
      <div className="mb-2 bg-white p-6">
        <button className="flex items-center text-gray-700 hover:text-gray-900 transition-colors">
          <Link to="/order-summary">
            <IoArrowBackCircleOutline
              className="mr-2 cursor-pointer"
              size={36}
            />
          </Link>

          <span className="text-2xl font-bold">Edit Order Summary Details</span>
        </button>
      </div>

      <div className="space-y-7 bg-white p-6">
        {/* User Information */}
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-bold mb-2">User Name</h2>
            <p className="pl-4 border-1 border-[#D9D9D9] p-4">
              {orderData.user.name}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-2">Email Id</h2>
            <p className="pl-4 border-1 border-[#D9D9D9] p-4">
              {orderData.user.email}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-2">Mobile Number</h2>
            <p className="pl-4 border-1 border-[#D9D9D9] p-4">
              {orderData.user.mobile}
            </p>
          </div>
        </div>

        {/* Order Details */}
        <div>
          <h2 className="text-lg font-bold mb-2">Order Details</h2>

          {/* Table for larger screens */}
          <div className="hidden md:block overflow-x-auto rounded-lg">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#D9D9D9] ">
                  <th className="p-3 px-4 text-left">SL.No</th>
                  <th className="p-3 px-4 text-left">Category</th>
                  <th className="p-3 px-4 text-left">Product Name</th>
                  <th className="p-3 px-4 text-left">Price</th>
                  <th className="p-3 px-4 text-left">Discount</th>
                  <th className="p-3 px-4 text-left">Final Price</th>
                </tr>
              </thead>
              <tbody>
                {orderData.products.map((product) => (
                  <tr
                    key={product.slNo}
                    className=" odd:bg-[#FFFAFB] even:bg-[#FFFFFF"
                  >
                    <td className="p-3 px-4">{product.slNo}</td>
                    <td className="p-3 px-4 ">
                      <span className=" border border-[#D9D9D9] p-2">
                        {product.category}
                      </span>
                    </td>
                    <td className="p-3 px-4 ">
                      <span className=" border border-[#D9D9D9] p-2">
                        {product.productName}
                      </span>
                    </td>
                    <td className="p-3 px-4">
                      <span className=" border border-[#D9D9D9] p-2">
                        ${product.price}
                      </span>
                    </td>
                    <td className="p-3 px-4 ">
                      <span className=" border border-[#D9D9D9] p-2">
                        {product.discount}
                      </span>
                    </td>
                    <td className="p-3 px-4">${product.finalPrice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards for mobile screens */}
          <div className="md:hidden space-y-4">
            {orderData.products.map((product) => (
              <div
                key={product.slNo}
                className="border rounded-lg p-4 bg-white shadow-sm"
              >
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-gray-600">SL.No</div>
                  <div>{product.slNo}</div>

                  <div className="text-gray-600">Category</div>
                  <div className="border-1 border-[#D9D9D9] p-2">
                    {product.category}
                  </div>

                  <div className="text-gray-600">Product Name</div>
                  <div>{product.productName}</div>

                  <div className="text-gray-600">Price</div>
                  <div>${product.price}</div>

                  <div className="text-gray-600">Discount</div>
                  <div>{product.discount}</div>

                  <div className="text-gray-600">Final Price</div>
                  <div className="font-medium">${product.finalPrice}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total Price */}
        <div>
          <h2 className="text-lg font-bold  mb-2">Total Price</h2>
          <p className="pl-4 text-xl font-medium">${orderData.totalPrice}</p>
        </div>
        <div>
          <h2 className="text-lg font-bold mb-2">Tax Amount</h2>
          <p className="pl-4 text-xl font-medium border-1 border-[#D9D9D9] p-4">
            ${orderData.tax}
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-2">Shipping Fees</h2>
          <p className="pl-4 text-xl font-medium border-1 border-[#D9D9D9] p-4">
            ${orderData.shippingFees}
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-2">Total</h2>
          <p className="pl-4 text-xl font-medium">${orderData.total}</p>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-2">Paid Amount</h2>
          <p className="pl-4 text-xl font-medium border-1 border-[#D9D9D9] p-4">
            ${orderData.paidAmount}
          </p>
        </div>

        <div>
          <h2 className="text-md font-bold mb-2">Pending Amount</h2>
          <p className="pl-4 text-xl font-medium">${orderData.pendingAmount}</p>
        </div>

        <div className="">
          <Link to="/order-summary">
            <button className="text-white bg-[#B71B36] px-7 py-2 rounded-md ">
              Update
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default EditOrdSmryDtl;
