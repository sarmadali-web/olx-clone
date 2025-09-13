import { useParams, Link } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();

  // Dummy product (in real app, fetch from API or DB)
  const product = {
    id,
    title: `Sample Product ${id}`,
    price: `${id * 5000} PKR`,
    category: "Mobiles",
    location: "Karachi",
    description:
      "This is a detailed description of the product. It includes features, condition, and other useful information.",
    image: "https://via.placeholder.com/600x400",
    seller: {
      name: "John Doe",
      joined: "Jan 2024",
    },
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Product Image */}
        <div className="md:col-span-2 bg-white rounded-lg shadow p-4">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-96 object-cover rounded"
          />
          <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
          <p className="text-green-600 text-xl font-semibold mt-2">{product.price}</p>
          <p className="text-gray-600 mt-2">{product.category} · {product.location}</p>

          {/* Description */}
          <h2 className="text-lg font-bold mt-6">Description</h2>
          <p className="text-gray-700 mt-2">{product.description}</p>
        </div>

        {/* Seller Info + Chat */}
        <div className="bg-white rounded-lg shadow p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-lg font-bold mb-4">Seller Description</h2>
            <p className="font-semibold">{product.seller.name}</p>
            <p className="text-sm text-gray-600">Member since {product.seller.joined}</p>
          </div>

          <Link
            to={`/chat/${product.id}`}
            className="mt-6 bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 transition"
          >
            Chat with Seller
          </Link>
        </div>
      </div>
    </div>
  );
}
