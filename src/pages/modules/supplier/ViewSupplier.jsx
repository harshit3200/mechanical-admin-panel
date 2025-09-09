import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Share2 } from "lucide-react";
import profile from "../../../assets/profileImg.png";
import { MoveLeft } from "lucide-react";

const orders = [
  { id: 1, date: "10/02/2025", name: "Leslie Alexander", item: "Castrol 900ml Engine Oil", quantity: 10, totalAmount: 1741.2, paidAmount: 1241.2, pendingAmount: 0 },
  { id: 2, date: "10/02/2025", name: "Brooklyn Simmons", item: "Castrol 900ml Engine Oil", quantity: 30, totalAmount: 300, paidAmount: 150, pendingAmount: 150 },
  { id: 3, date: "10/02/2025", name: "Darlene Robertson", item: "Castrol 900ml Engine Oil", quantity: 20, totalAmount: 750, paidAmount: 500, pendingAmount: 124 },
];

const ViewSupplier = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the order by ID
  const order = orders.find((order) => order.id === parseInt(id));

  if (!order) {
    return <p>Loading or No Data Found...</p>;
  }

  const handleShare = () => {
    navigator.share({
      title: "Supplier Details",
      text: `Check out details of ${order.name}`,
    });
  };

  return (
    <div className="p-6 bg-white mt-8">
      <div className="p-4 bg-white shadow-xs rounded-sm mb-3 flex gap-2">
        <button
          onClick={() => navigate(-1)}
          className="cursor-pointer text-lg mr-3 rounded-full border-2 p-1 mb-4"
        >
          <MoveLeft />
        </button>
        <p className="text-2xl font-semibold">View Supplier</p>
      </div>

      <div className="text-left">
        <img src={profile} alt="Logo" className="w-16 h-16 mb-4" />
        <h2 className="text-2xl font-semibold">{order.name}</h2>
        <p>Email: example@more.com</p>
        <p>Mobile: 9876543210</p>
      </div>

      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">Details</h3>
        <p><strong>User Name:</strong> {order.name}</p>
        <p><strong>Product Quantity:</strong> {order.quantity}</p>
        <p><strong>Order Items:</strong> {order.item}</p>
        <p><strong>Date:</strong> {order.date}</p>
      </div>

      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">Price Details</h3>
        <p><strong>Final Price:</strong> ${order.totalAmount - order.paidAmount}</p>
        <p><strong>Total Amount:</strong> ${order.totalAmount}</p>
        <p><strong>Pending Amount:</strong> ${order.pendingAmount}</p>
      </div>

      <button
        onClick={handleShare}
        className="bg-[#B71B36] text-white px-4 py-2 rounded flex gap-2 mt-4 cursor-pointer"
      >
        <Share2 /> Share
      </button>
    </div>
  );
};

export default ViewSupplier;
