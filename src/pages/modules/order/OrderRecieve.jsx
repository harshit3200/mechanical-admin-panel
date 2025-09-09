import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import edit1 from "../../../assets/edit1.svg";
import cross from "../../../assets/cross.svg";
import eye from "../../../assets/eye.svg";
import close from "../../../assets/close.svg";

const OrderRecieve = () => {
    const [rows, setRows] = useState([
        { id: 1, UserDetails: "CHHAYABEN PATEL Email:chaya.patel@gmail.com Mobile: 9974706373", Status: "Completed", TotalAmount: "$500", PaidAmount: "$500", PendingAmount: "$0" },
        { id: 2, UserDetails: "JOHN DOE Email:john.doe@example.com Mobile: 1234567890", Status: "Pending", TotalAmount: "$300", PaidAmount: "$100", PendingAmount: "$200" },
        { id: 3, UserDetails: "SARA SMITH Email:sara.smith@example.com Mobile: 9876543210", Status: "Completed", TotalAmount: "$800", PaidAmount: "$800", PendingAmount: "$0" },
        { id: 4, UserDetails: "MIKE WILLIAMS Email:mike.williams@example.com Mobile: 1231231230", Status: "Completed", TotalAmount: "$200", PaidAmount: "$200", PendingAmount: "$0" },
        { id: 5, UserDetails: "MIKE WILLIAMS Email:mike.williams@example.com Mobile: 1231231230", Status: "Completed", TotalAmount: "$200", PaidAmount: "$200", PendingAmount: "$0" },
    ]);

    const [page, setPage] = useState(1);
    const [overlay, setOverlay] = useState(false);
    const [overView, setOverView] = useState(false);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [search, setSearch] = useState("");

    const navigate = useNavigate();

    const handleClick = () => navigate('/order-recieve/addOrder');
    const goToEdit = () => navigate('/order-recieve/editOrder');
    const handleRowsPerPage = (e) => {
        setRowsPerPage(Number(e.target.value));
        setPage(1);
    };

    const filteredRows = rows.filter((row) =>
        row.UserDetails.toLowerCase().includes(search.toLowerCase())
    );

    const paginatedRows = filteredRows.slice((page - 1) * rowsPerPage, page * rowsPerPage);
    const totalPages = Math.ceil(filteredRows.length / rowsPerPage);

    const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) setPage(newPage);
    };

    return (
        <div className="p-2 relative">
            <div className="bg-white flex justify-between flex-col md:flex-row my-3 p-4 gap-4 text-gray-600 font-semibold">
                <div className="flex justify-start items-start md:items-center">
                    <h1 className="font-[600] md:text-3xl mb-4 md:mb-0 mr-6 text-lg">Order Recieve</h1>
                    <span className="mr-2">Show</span>
                    <input type="number" value={rowsPerPage} onChange={handleRowsPerPage} className="p-2 border mx-4" min="1" max="50" />
                    <span className="mr-2">Entries</span>
                </div>
                <div className="flex items-center mt-4 gap-6 md:mt-0">
                    <label className="mr-2">Search:</label>
                    <input type="text" placeholder="Search service" value={search} onChange={(e) => setSearch(e.target.value)} className="p-2 border rounded" />
                    <button onClick={handleClick} className="bg-red-700 w-full md:w-[15vw] text-white p-3 md:p-2 rounded-lg md:mt-0">Add Order</button>
                </div>
            </div>

            <div className="bg-white p-5">
                <div className="overflow-x-auto">
                    <table className="table-auto w-full border border-gray-400">
                        <thead>
                            <tr className="bg-gray-300 text-xl text-center">
                                <th className="h-[80px] p-2 text-sm">Sr. No.</th>
                                <th className="p-2 text-left break-words text-sm">User Details</th>
                                <th className="p-2 break-words text-sm">Status</th>
                                <th className="p-2 break-words text-sm">Total Amount</th>
                                <th className="p-2 break-words text-sm">Paid Amount</th>
                                <th className="p-2 break-words text-sm">Pending Amount</th>
                                <th className="p-2 text-sm">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-center">
                            {paginatedRows.map((row, index) => (
                                <tr key={row.id} className={`${index % 2 === 0 ? "bg-gray-100" : "bg-white"} text-gray-500 font-semibold h-[80px]`}>
                                    <td className="py-4 px-2 max-md:text-xs break-words">{row.id}</td>
                                    <td className="py-4 px-2 text-start break-words w-[10vw] max-md:text-xs">{row.UserDetails}</td>
                                    <td className="py-4 px-2 max-md:text-xs break-words">{row.Status}</td>
                                    <td className="py-4 px-2 max-md:text-xs break-words">{row.TotalAmount}</td>
                                    <td className="py-4 px-2 max-md:text-xs break-words">{row.PaidAmount}</td>
                                    <td className="py-4 px-2 max-md:text-xs break-words">{row.PendingAmount}</td>
                                    <td className="py-4 px-2 pt-5">
                                        <div className="flex gap-2 justify-center flex-wrap items-center">
                                            <img onClick={goToEdit} src={edit1} alt="edit" className="w-5 h-5 cursor-pointer" />
                                            <img onClick={() => setOverlay(true)} src={cross} alt="delete" className="w-5 h-5 cursor-pointer" />
                                            <img onClick={() => setOverView(true)} src={eye} alt="view" className="w-5 h-5 cursor-pointer" />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Block overlay */}
                {overlay && (
                    <div className="flex justify-center items-center w-full h-full absolute z-40 top-0 bg-opacity-50">
                        <div className="flex flex-col gap-8 bg-white min-w-[70%] md:min-w-[25vw] min-h-[25vh] rounded-md shadow-md">
                            <h1 className="font-[600] text-lg mt-10 text-center">Are you sure want to Block?</h1>
                            <div className="flex justify-around gap-6 my-2 items-center mx-6">
                                <button className="cursor-pointer text-[#c02727] bg-[#ffffff] border-2 border-[#c02727] px-8 py-2 rounded-md font-[500] text-sm" onClick={() => setOverlay(false)}>
                                    Cancel
                                </button>
                                <button className="cursor-pointer bg-[#c02727] text-[#ffffff] px-11 py-2 rounded-md font-[500] text-sm">
                                    Yes
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Over View */}
                {overView && (
                    <div className="flex justify-center items-center w-full h-full absolute z-40 top-5 bg-opacity-50">
                        <div className="flex flex-col gap-8 bg-white min-w-[80%] sm:min-w-[25vw] min-h-[25vh] absolute rounded-lg shadow-md">
                            <img src={close} onClick={() => setOverView(false)} alt="" className="size-7 cursor-pointer absolute right-4 top-4" />
                            <div className="flex flex-col gap-4 mx-6">
                                <div className="info">
                                    <h1 className="font-[600] text-lg mt-10 my-3">Basic Information</h1>
                                    <p className="break-words text-sm">
                                        CHHAYABEN PATEL <br />
                                        Email:chaya.patel@gmail.com <br />
                                        Mobile: 9974706373<br />
                                    </p>
                                </div>
                                <div className="status">
                                    <h1 className="font-[600] text-lg my-3">Status</h1>
                                    <p className="break-words text-sm">Completed</p>
                                </div>
                                <div className="TotalAmount">
                                    <h1 className="font-[600] text-lg my-3">Total Amount</h1>
                                    <p className="break-words text-sm">$100</p>
                                </div>
                                <div className="PaidAmount">
                                    <h1 className="font-[600] text-lg my-3">Paid Amount</h1>
                                    <p className="break-words text-sm">$100</p>
                                </div>
                                <div className="outDating Amount mb-4 ">
                                    <h1 className="font-[600] text-lg my-3">Outdating Amount</h1>
                                    <p className="break-words text-sm">$0</p>
                                </div>
                            </div>
                            <div className="flex justify-end gap-6 items-center mx-6 mb-8">
                                <button className="cursor-pointer bg-[#c02727] text-[#ffffff] px-11 py-2 rounded-md font-[500] text-sm" onClick={goToEdit}>
                                    Edit
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex justify-between items-center text-xl text-gray-700 mt-10">
                    <span>Showing {Math.min((page - 1) * rowsPerPage + 1, filteredRows.length)} to {Math.min(page * rowsPerPage, filteredRows.length)} of {filteredRows.length} entries</span>
                    <div className="flex flex-wrap gap-2 text-[#7EC1B1] text-lg">
                        <button onClick={() => handlePageChange(page - 1)} disabled={page === 1} className="px-4 py-2 border border-[#7EC1B1] rounded-lg">Previous</button>
                        {[...Array(totalPages)].map((_, idx) => (
                            <button key={idx} onClick={() => handlePageChange(idx + 1)} className={`p-2 border rounded-lg border-[#7EC1B1] ${page === idx + 1 ? "bg-red-700 text-white" : ""} w-[40px]`}>{idx + 1}</button>
                        ))}
                        <button onClick={() => handlePageChange(page + 1)} disabled={page === totalPages} className="px-4 py-2 border border-[#7EC1B1] rounded-lg">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderRecieve;
