import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { VscEye } from "react-icons/vsc";
import { LuArrowUpDown } from "react-icons/lu";
import { FaPlus } from "react-icons/fa";
import { ArrowDownUp } from "lucide-react";
import prdtImg from '../../../assets/ViewImg.svg';

const productData = [
  {id: 1, category: "Engine Oil", pName: "Castrol 900ml", pDescription: "High-quality engine oil", price: "499" , gstTax: "49",points:"10",discount:"10%",deliveryFee:"49", productImg:prdtImg},
  { id: 1, category: "Engine Oil", pName: "Castrol 900ml", pDescription: "High-quality engine oil", price: "499" , gstTax: "49",points:"10",discount:"10%",deliveryFee:"49"},
  { id: 2, category: "Air Filter", pName: "Hero Air Filter", pDescription: "Long-lasting air filter", price: "499",  gstTax: "49",points:"10",discount:"10%",deliveryFee:"49"},
  { id: 3, category: "Brake Shoes", pName: "Hero Brake Shoes", pDescription: "Durable brake shoes", price: "499" , gstTax: "49",points:"10",discount:"10%",deliveryFee:"49"},
];

const Product = () => {
  const [products, setProducts] = useState(productData);
  const navigate=useNavigate()
  // const [customers, setCustomers] = useState(customersData);
  const [searchQuery, setSearchQuery] = useState("");
  const [addProduct, setAddProduct] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  // Filtering products
  const filteredProducts = products.filter((product) =>
    product.pName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  
  const goToAdd=()=>{
    navigate('/product/addProduct')
  }
  const goToEdit=()=>{
    navigate('/product/editProduct')
  }

  return (
    <div>
      <div className="flex justify-between p-4 bg-white shadow-xs rounded-sm items-center pb-4 mb-4">
        <h2 className="text-xl font-semibold">Product List</h2>
        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center">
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
              placeholder="Search products..."
              className="border p-2 rounded"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <button
          // onClick={() => setAddProduct(true)}
          onClick={goToAdd}
          className="bg-[#B71B36] text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-red-600"
        >
          <FaPlus /> Add New Product
        </button>
      </div>

      <div className="bg-white p-6 min-h-screen rounded-lg shadow-md overflow-x-auto lg:max-w-full ">
        <div className="w-full max-h-[500px] overflow-auto md:max-w-150 sm:w-max-100 lg:max-w-300 scrollbar-hide">
          <table className="w-full min-h-screen rounded-md overflow-hidden">
            <thead className="bg-[#D9D9D9] ">
              <tr>
                <th className=" p-4">SR.No.</th>
                <th className="p-4 "><span className="flex items-center gap-1 ">Category<LuArrowUpDown /></span></th>
                <th className="p-4 "><span className="flex min-w-30 items-center gap-1 ">Product Name <LuArrowUpDown /></span></th>
                <th className="p-4">Description </th>
                <th className="p-4 "> <span className="flex items-center gap-1 ">Price <LuArrowUpDown /></span></th>
                <th className="p-4">GST/Tax</th>
                <th className="p-4">Points</th>
                <th className="p-4 "> <span className="flex items-center gap-1 ">Discount <LuArrowUpDown /></span></th>
                <th className="p-4 min-w-36">Delivery Fees</th>
                <th className="p-4 min-w-36">Photo</th>
                <th className="p-4 min-w-36">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product, index) => (
                <tr key={product.id} className="odd:bg-[#FFFAFB] even:bg-[#FFFFFF] text-center">
                  <td className="p-4 text-center">{index + 1}</td>
                  <td className="p-4">{product.category}</td>
                  <td className="p-4">{product.pName}</td>
                  <td className="p-4">{product.pDescription}</td>
                  <td className="p-4">${product.price}</td>
                  <td className="p-4">$49</td>
                  <td className="p-4">{product.points}</td>
                  <td className="p-4">{product.discount}</td>
                  <td className="p-4">{product.deliveryFee}</td>
                  <td className="p-4"><img src={prdtImg} alt="productImg" /></td>
                  <td className="p-4 flex justify-center items-center h-28 md:mt-4.5 gap-3">
                  <button onClick={() => setViewCustomer(true)} className="text-red-500 cursor-pointer hover:text-red-700">
                    <VscEye />
                  </button>
                  <button className="text-red-500 cursor-pointer hover:text-red-700">
                    <FiTrash2 size={18} />
                  </button>                  
                  <button className="text-red-500 cursor-pointer hover:text-red-700">
                    <FiEdit size={18} />
                  </button>                  
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-4">
          <span>Showing {filteredProducts.length} of {products.length} Entries</span>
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

export default Product;
