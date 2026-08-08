export default async function JobDetails({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <main className="p-8 bg-white rounded-lg shadow-sm">
            <h1 className="text-2xl font-bold mb-2">Job Details</h1>
            <p className="text-gray-600">
                You are currently viewing the job with ID: <span className="font-bold text-black">{id}</span>
            </p>
        </main>
    )
}