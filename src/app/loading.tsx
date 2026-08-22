export default function Loading() {
    return (
        <main className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Your Applications</h1>
            </div>
            <div className="mb-6 flex gap-2">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-9 w-24 bg-gray-200 rounded-full animate-pulse"></div>
                ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="border p-5 rounded-lg shadow-sm bg-white h-[120px] animate-pulse">
                        <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                        <div className="h-5 bg-gray-200 rounded w-1/2 mb-4"></div>
                        <div className="flex justify-between items-center mt-4">
                            <div className="h-6 bg-gray-200 rounded-full w-20"></div>
                            <div className="h-4 bg-gray-200 rounded w-24"></div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    )
}