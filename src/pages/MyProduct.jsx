// src/pages/MyProducts.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function MyProducts() {
  const [products, setProducts] = useState([]);

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("products")) || [];
    if (currentUser) {
      setProducts(stored.filter((p) => p.sellerId === currentUser.id));
    }
  }, [currentUser]);

  const handleDelete = (id) => {
    const stored = JSON.parse(localStorage.getItem("products")) || [];
    const updated = stored.filter((p) => p.id !== id);
    localStorage.setItem("products", JSON.stringify(updated));
    setProducts(updated.filter((p) => p.sellerId === currentUser.id));
  };

  if (!currentUser) {
    return (
      <div className="p-6 text-center text-red-500">
        Please sign in to see your products.
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">My Products</h1>

      {products.length === 0 ? (
        <p className="text-gray-500">No products listed yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div key={p.id} className="bg-white shadow rounded p-4">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-40 object-cover mb-3 rounded"
              />
              <h2 className="font-bold text-lg">{p.title}</h2>
              <p className="text-gray-600">{p.category} · {p.location}</p>
              <p className="text-green-600 font-bold mt-2">{p.price}</p>

              <div className="flex gap-3 mt-4">
                <Link
                  to={`/edit/${p.id}`}
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
