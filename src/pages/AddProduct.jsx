import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Mobiles");
  const [location, setLocation] = useState("Karachi");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();

  const categories = ["Mobiles", "Cars", "Bikes", "Laptops", "Furniture"];
  const locations = ["Karachi", "Lahore", "Islamabad", "Faisalabad", "Peshawar"];

  const maxDesc = 1000;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !price || !category || !location || !description.trim()) {
      alert("Please fill in all required fields (title, price, category, location, description).");
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
    if (!currentUser) {
      alert("Please sign in before adding a product.");
      navigate("/signin");
      return;
    }

    const products = JSON.parse(localStorage.getItem("products")) || [];

    const newProduct = {
      id: Date.now(),
      title: title.trim(),
      price: Number(price),
      category,
      location,
      image: image.trim(),
      description: description.trim(),
      sellerId: currentUser.id || null,
      sellerName: currentUser.firstname || currentUser.name || "Seller",
      createdAt: new Date().toISOString(),
    };

    products.unshift(newProduct); // show newest first
    localStorage.setItem("products", JSON.stringify(products));

    alert("✅ Product added successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start p-6">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-2xl p-6">
        <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">
          Add New Product
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block font-semibold mb-1">Product Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="Enter product title"
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="block font-semibold mb-1">Price (PKR)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="Enter price"
              required
              min="0"
            />
          </div>

          {/* Category & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border rounded p-2"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">Location</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full border rounded p-2"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded p-2 min-h-[120px] resize-vertical"
              placeholder="Describe your item: condition, specs, flaws, contact info, etc."
              maxLength={maxDesc}
              required
            />
            <div className="text-sm text-gray-500 mt-1 flex justify-between">
              <span>Provide clear details to attract buyers.</span>
              <span>{description.length}/{maxDesc}</span>
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="block font-semibold mb-1">Image URL (optional)</label>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="w-full border rounded p-2"
              placeholder="Paste an image link (jpg/png) or leave empty"
            />
          </div>

          {/* Preview */}
          {image && (
            <div className="mt-2">
              <img
                src={image}
                alt="Preview"
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="w-full h-56 object-cover rounded-lg shadow"
              />
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition"
          >
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
}
