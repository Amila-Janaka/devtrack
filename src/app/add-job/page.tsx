// src/app/add-job/page.tsx
"use client"; // Required for useState and form handling

import { useState, ChangeEvent, FormEvent } from "react";
import { JobStatus } from "@/types";
import { useRouter } from "next/navigation";

export default function AddJobPage() {
    const router = useRouter();

    // 1. We type the state to ensure 'status' can only be a valid JobStatus
    const [formData, setFormData] = useState({
        company: "",
        position: "",
        status: "Pending" as JobStatus,
    });

    // 2. Strict typing for the onChange event
    // This handles both text inputs AND select dropdowns
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // 3. Strict typing for the onSubmit event
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // Prevents the page from reloading

        console.log("Ready to send to API:", formData);
        alert(`Mock Submitted: ${formData.position} at ${formData.company}`);

        // Redirect back to the dashboard
        router.push("/");
    };

    return (
        <main className="p-8 max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Add New Job Application</h1>

            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-sm border">

                {/* Company Input */}
                <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                        Company Name
                    </label>
                    <input
                        type="text"
                        id="company"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="e.g. Google"
                    />
                </div>

                {/* Position Input */}
                <div>
                    <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-1">
                        Position / Title
                    </label>
                    <input
                        type="text"
                        id="position"
                        name="position"
                        required
                        value={formData.position}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="e.g. Frontend Engineer"
                    />
                </div>

                {/* Status Dropdown */}
                <div>
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                        Current Status
                    </label>
                    <select
                        id="status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                    >
                        <option value="Pending">Pending</option>
                        <option value="Interviewing">Interviewing</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition-colors"
                >
                    Save Application
                </button>
            </form>
        </main>
    );
}