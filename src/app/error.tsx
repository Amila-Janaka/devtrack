"use client";
import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.log(error);
    }, [error]);
    return (
        <main className="p-8 flex flex-col items-center justify-center min-h-[50vh]">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Something went wrong!</h2>
            <p className="text-gray-600 mb-6">We could not load your dashboard data.</p>
            <button
                onClick={() => reset()}
                className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors">
                    Try Again
            </button>
        </main>
    )
}