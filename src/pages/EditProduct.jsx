import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  // For now: dummy product data
  const dummyProducts = [
    {
      id: 1,
      title: "iPhone 13 Pro",
      price: "200,000",
      category: "Mobiles",
      location: "Karachi",
      description: "Slightly used iPhone 13 Pro with box and charger.",
    },
    {
      id: 2,
      title: "Honda Civic 2020",
      price: "3,000,000",
      category: "Cars",
      location: "Lahore",
      description: "Well maintained Honda Civic 2020 model.",
    },
  ];

  // Find product by ID
  const product = dummyProducts.find((p) => p.id === parseInt(id));

  // State for form
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "",
    location: "",
    description: "",
  });

  // Load product data into form
  useEffect(() => {
    if (product) {
      setForm({
        title: product.title,
        price: product.price,
        category: product.category,
        location: product.location,
        description: product.description,
      });
    }
  }, [product]);

  // Handle change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated product:", form);
    // Later: send update request to backend
    navigate("/my-products");
  };

  if (!product) {
    return <p className="p-6">Product not found.</p>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Edit Product</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Product Title"
          className="w-full border p-2 rounded"
          required
        />

        <input
          type="text"
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full border p-2 rounded"
          required
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        >
          <option value="">Select Category</option>
          <option value="Mobiles">Mobiles</option>
          <option value="Cars">Cars</option>
          <option value="Bikes">Bikes</option>
          <option value="Laptops">Laptops</option>
          <option value="Furniture">Furniture</option>
        </select>

        <select
          name="location"
          value={form.location}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        >
          <option value="">Select Location</option>
          <option value="Karachi">Karachi</option>
          <option value="Lahore">Lahore</option>
          <option value="Islamabad">Islamabad</option>
          <option value="Faisalabad">Faisalabad</option>
          <option value="Peshawar">Peshawar</option>
        </select>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Product Description"
          className="w-full border p-2 rounded h-28"
          required
        ></textarea>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Update Product
        </button>
      </form>
    </div>
  );
}
