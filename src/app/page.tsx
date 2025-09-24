export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center">
        <h1 className="text-4xl font-bold mb-4 text-blue-700">Card Style 🃏</h1>
        <p className="mb-6 text-gray-600">
          A homepage styled like a centered card.
        </p>
        <a
          href="/products"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800"
        >
          View Products
        </a>
      </div>
    </main>
  );
}
