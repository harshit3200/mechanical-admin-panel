import React from "react";
import InvoiceImg from "../../../assets/more.svg";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
const InvoiceWithOutTax = () => {
  const invoiceData = {
    invoiceNumber: "#116GD16065634",
    invoiceReference: "677864230",
    invoiceDate: "Jul 13, 2019",
    validTill: "Jul 15, 2019",
    customer: {
      name: "CHHAYABEN PATEL",
      email: "chaya.patel@gmail.com",
      mobile: "9974706373",
    },
    items: [
      {
        id: 1,
        category: "Engine Oil",
        product: "Castrol 900ml",
        price: 499,
        discount: "10%",
        finalPrice: 449,
      },
      {
        id: 2,
        category: "Air Filter",
        product: "Hero Air Filter",
        price: 299,
        discount: "5%",
        finalPrice: 284,
      },
      {
        id: 3,
        category: "Brake Shoes",
        product: "Hero Brake Shoes",
        price: 799,
        discount: "5%",
        finalPrice: 759,
      },
    ],
    payment: {
      finalPrice: 1492,
      //  tax: 149.2,
      shipping: 100,
      totalAmount: 1741.2,
      paidAmount: 1741.2,
      pendingAmount: 0,
    },
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      {/* Main Content */}
      <div className="flex-grow overflow-auto">
        <div className="mb-2 bg-white p-6">
          <button className="flex items-center text-gray-700 hover:text-gray-900 transition-colors">
            <Link to="/order-summary/invoice">
              <IoArrowBackCircleOutline
                className="mr-2 cursor-pointer"
                size={28}
              />
            </Link>

            <span className="text-xl font-bold">Preview</span>
          </button>
        </div>

        {/* Payment Slip Content */}
        <div className=" rounded-lg shadow ">
          <div className="flex flex-col md:flex-row justify-between items-start mb-2 bg-white">
            <div className="flex items-center mb-2 md:mb-0">
              <img src={InvoiceImg} alt="MORE Logo" className="" />
            </div>

            <div className="text-right m-6">
              <p className="font-semibold">INVOICE #</p>
              <p>{invoiceData.invoiceNumber}</p>
              <p className="mt-2">
                Invoice Reference No : {invoiceData.invoiceReference}
              </p>
              <p>Invoice Date : {invoiceData.invoiceDate}</p>
              <p>Valid Till : {invoiceData.validTill}</p>
            </div>
          </div>

          <div className="bg-white p-4">
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Billed To</h3>
              <h4 className="text-xl font-bold">{invoiceData.customer.name}</h4>
              <p className="mt-2">Email: {invoiceData.customer.email}</p>
              <p>Mobile: {invoiceData.customer.mobile}</p>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Details</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full rounded-lg ">
                  <thead>
                    <tr className="bg-[#D9D9D9]">
                      <th className="py-3 px-4 text-left">SL.No</th>
                      <th className="py-3 px-4 text-left">Category</th>
                      <th className="py-3 px-4 text-left">Product Name</th>
                      <th className="py-3 px-4 text-right">Price</th>
                      <th className="py-3 px-4 text-center">Discount</th>
                      <th className="py-3 px-4 text-right">Final Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceData.items.map((item) => (
                      <tr
                        key={item.id}
                        className="border-t border-gray-200 odd:bg-[#FFFAFB] even:bg-[#FFFFFF]"
                      >
                        <td className="py-3 px-4">{item.id}</td>
                        <td className="py-3 px-4">{item.category}</td>
                        <td className="py-3 px-4">{item.product}</td>
                        <td className="py-3 px-4 text-right">${item.price}</td>
                        <td className="py-3 px-4 text-center">
                          {item.discount}
                        </td>
                        <td className="py-3 px-4 text-right">
                          ${item.finalPrice}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Payment Details</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-bold">Final Price:</span>
                  <span className="">${invoiceData.payment.finalPrice}</span>
                </div>
                {/* <div className="flex justify-between">
                     <span className="font-bold">Tax (10%):</span>
                     <span className="">${invoiceData.payment.tax}</span>
                   </div> */}
                <div className="flex justify-between">
                  <span className="font-bold">Shipping Fees:</span>
                  <span className="">${invoiceData.payment.shipping}</span>
                </div>
                <div className="flex justify-between  mt-4 border-gray-200">
                  <span className="font-bold">Total Amount:</span>
                  <span className="">${invoiceData.payment.totalAmount}</span>
                </div>
                <div className="flex justify-between border-gray-200">
                  <span className="font-bold">Paid Amount:</span>
                  <span className="">${invoiceData.payment.paidAmount}</span>
                </div>

                <div className="flex justify-between border-gray-200">
                  <span className="font-bold">Pending Amount:</span>
                  <span className="">${invoiceData.payment.pendingAmount}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto px-4 py-5">
              <button className="flex-1 py-2 px-3 rounded-lg border border-red-700 text-red-700 font-medium hover:bg-red-50 transition-colors duration-300">
                Print
              </button>
              <button className="flex-1 py-2 px-3 rounded-lg bg-[#B71B36] text-white font-medium hover:bg-red-800 transition-colors duration-300">
                Download
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceWithOutTax;
