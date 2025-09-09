import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import LeftArrow from "../../../assets/LeftArrow.svg";
import dropDown from "../../../assets/dropDown.svg";
import plus from "../../../assets/plus.svg";

const Reports = () => {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0); // Track current Notification index

    // Sample Notification data
    const [Notifications, setNotifications] = useState([
        {
            NotificationTitle: "",
            NotificationMessage: "",
            NotificationURL: "",
            NotificationCategory: "",
        },
    ]);

    const [errors, setErrors] = useState({
        NotificationTitle: "",
        NotificationCategory: "",
        NotificationMessage: "",
        NotificationURL: "",
    });

    const handleChange = (field, value) => {
        setNotifications((prevNotifications) =>
            prevNotifications.map((Notification, index) =>
                index === currentIndex ? { ...Notification, [field]: value } : Notification
            )
        );
    };

    const [dropdowns, setDropdowns] = useState({
        Notification: false,
    });

    const handleSelection = (key, value) => {
        setNotifications((prevNotifications) =>
            prevNotifications.map((Notification, index) =>
                index === currentIndex ? { ...Notification, [key]: value } : Notification
            )
        );
        setDropdowns({ ...dropdowns, [key]: false });
    };

    const [selections, setSelections] = useState({
        Notification: "Select Notification",
    });

    const toggleDropdown = (key) => {
        setDropdowns({ ...dropdowns, [key]: !dropdowns[key] });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Handle file (upload, preview, etc.)
            console.log(file);
        }
    };

    const handleSubmit = () => {
        const Notification = Notifications[currentIndex]; // Get the current Notification to validate
        let validationErrors = {};

        if (!Notification.NotificationTitle) {
            validationErrors.NotificationTitle = "Title is required.";
        }
        if (!Notification.NotificationCategory) {
            validationErrors.NotificationCategory = "Category is required.";
        }
        if (!Notification.NotificationMessage) {
            validationErrors.NotificationMessage = "Message is required.";
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        alert("Notification submitted successfully!");
    };

    const dropdownItems = {
        Notification: ["Notification 1", "Notification 2", "Notification 3"],
    };

    const Dropdown = ({ label, options, selectedValue, onSelect, toggleDropdown, isOpen }) => (
        <div className="flex flex-col gap-2 mx-6">
            <h2 className="font-medium text-lg capitalize">{label}</h2>
            <div className="relative w-full">
                <button
                    onClick={toggleDropdown}
                    className="w-[70vw] border border-gray-300 rounded-sm px-4 py-5 flex justify-between items-center"
                >
                    <span className="px-3">{selectedValue || "Select Category"}</span>
                    <img src={dropDown} alt="Dropdown Icon" />
                </button>
                {isOpen && (
                    <div className="absolute right-0 z-10 mt-1 bottom-16 bg-white border border-gray-300 rounded-md shadow-lg w-[20vw]">
                        {options.map((item) => (
                            <div
                                key={item}
                                className="w-full p-2 hover:bg-gray-100 cursor-pointer text-center"
                                onClick={() => onSelect(item)}
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <div className="min-w-[75vw] container mx-auto flex flex-col gap-4 py-4">
            <div className="heading flex gap-4 items-center bg-white py-4 px-4">
                <img src={LeftArrow} alt="" className="size-10 font-bold cursor-pointer" />
                <h1 className="text-3xl my-4 font-[500]">Send Notification</h1>
            </div>
            <div className="Body bg-white min-h-[40vh] min-w-[75vw] rounded-xl shadow-xs px-6 py-4 flex flex-col gap-6">
                {/* First row */}
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-medium text-lg capitalize">Notification Title</h2>
                        <div className="relative w-full">
                            <input
                                type="text"
                                id="NotificationTitle"
                                className="px-4 py-5 border border-gray-400 rounded-sm w-[70vw] placeholder-gray-300"
                                placeholder="Enter Notification Title"
                                value={Notifications[currentIndex].NotificationTitle}
                                onChange={(e) => handleChange("NotificationTitle", e.target.value)}
                            />
                            {errors.NotificationTitle && (
                                <span className="text-red-500 text-sm">{errors.NotificationTitle}</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Second row */}
                <div className="flex flex-wrap items-center justify-between px-6">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-medium text-lg capitalize">Notification Message</h2>
                        <div className="relative w-full">
                            <textarea
                                id="NotificationMessage"
                                className="px-4 py-5 border border-gray-400 rounded-sm w-[70vw] placeholder-gray-300 h-[20vh]"
                                placeholder="Enter Notification Message"
                                value={Notifications[currentIndex].NotificationMessage}
                                onChange={(e) => handleChange("NotificationMessage", e.target.value)}
                            />
                            {errors.NotificationMessage && (
                                <span className="text-red-500 text-sm">{errors.NotificationMessage}</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Third row */}
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-medium text-lg capitalize">Notification URL (Optional)</h2>
                        <div className="relative w-full">
                            <input
                                type="text"
                                id="NotificationURL"
                                className="px-4 py-5 border border-gray-400 rounded-sm w-[70vw] placeholder-gray-300"
                                placeholder="Enter Notification URL"
                                value={Notifications[currentIndex].NotificationURL}
                                onChange={(e) => handleChange("NotificationURL", e.target.value)}
                            />
                            {errors.NotificationURL && (
                                <span className="text-red-500 text-sm">{errors.NotificationURL}</span>
                            )}
                        </div>
                    </div>
                </div>

                {/* Image/Video File Upload */}
                <div className="flex flex-wrap items-center justify-between gap-11 px-6">
                    <div className="flex flex-col gap-2">
                        <h2 className="font-medium text-lg capitalize">Image/Video</h2>
                        <div className="relative w-full">
                            <input
                                type="file"
                                id="Image/Video"
                                className="px-4 py-5 border border-gray-400 rounded-sm w-[70vw] placeholder-gray-300"
                                placeholder="Enter Image/Video"
                                onChange={handleFileChange}
                            />
                        </div>
                    </div>
                </div>

                {/* Dropdown for Notification Category */}
                <Dropdown
                    label="Notification Category"
                    options={dropdownItems.Notification}
                    selectedValue={Notifications[currentIndex].NotificationCategory}
                    onSelect={(item) => handleSelection("NotificationCategory", item)}
                    toggleDropdown={() => toggleDropdown("Notification")}
                    isOpen={dropdowns.Notification}
                />

                {/* Submit Button */}
                <div className="flex gap-24 my-2 items-center mx-6">
                    <button
                        className="bg-[#c02727] text-[#ffffff] px-14 py-2 rounded-md font-[500] text-lg"
                        onClick={handleSubmit}
                    >
                        Send Notification
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Reports;
