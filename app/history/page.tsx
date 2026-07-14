export default function HistoryPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white p-10 rounded-3xl shadow-xl text-center">
        <h1 className="text-4xl font-bold text-green-700">
          Analysis History 📜
        </h1>

        <p className="mt-4 text-gray-600">
          Your previous waste analyses will appear here.
        </p>
      </div>
    </div>
  );
}