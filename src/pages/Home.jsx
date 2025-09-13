import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Car, Bike, Smartphone, Laptop, Sofa } from "lucide-react";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [search, setSearch] = useState("");

  const locations = ["All", "Karachi", "Lahore", "Islamabad", "Faisalabad", "Peshawar"];

  const categories = [
    { name: "All" },
    { name: "Mobiles", icon: Smartphone },
    { name: "Cars", icon: Car },
    { name: "Bikes", icon: Bike },
    { name: "Laptops", icon: Laptop },
    { name: "Furniture", icon: Sofa },
  ];

  // Dummy products
  const products = Array.from({ length: 20 }, (_, i) => {
    const cat = categories[(i % (categories.length - 1)) + 1];
    const loc = locations[(i % (locations.length - 1)) + 1];
    return {
      id: i + 1,
      title: `${cat.name} Item ${i + 1}`,
      price: `${(i + 1) * 5000} PKR`,
      category: cat.name,
      location: loc,
      image: "https://via.placeholder.com/250",
    };
  });

  // Filter
  const filteredProducts = products.filter((p) => {
    const matchCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchLocation = selectedLocation === "All" || p.location === selectedLocation;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchLocation && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* 🔹 Top Filters Bar */}
      <div className="bg-blue-600 p-4 flex flex-col md:flex-row gap-4 items-center justify-between text-white">
        {/* Location */}
        <div className="flex items-center gap-2 w-full md:w-1/4">
          <MapPin className="text-white" />
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full p-2 rounded text-black"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Search */}
        <div className="flex items-center w-full md:w-2/4 border rounded overflow-hidden bg-white">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 p-2 outline-none text-black"
          />
          <button className="px-4 bg-blue-700 text-white">Search</button>
        </div>

        {/* Category Dropdown */}
        <div className="w-full md:w-1/4">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full p-2 rounded text-black"
          >
            {categories.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 🔹 Banner */}
      <div className="p-4">
        <img
          src="https://via.placeholder.com/1400x300.png?text=Big+Ad+Banner"
          alt="Ad Banner"
          className="w-full rounded-lg shadow"
        />
      </div>

      {/* 🔹 Trending Categories */}
      <h2 className="text-xl font-bold px-6 mt-6 mb-4">Trending Categories</h2>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 px-6">
        {categories
          .filter((c) => c.name !== "All")
          .map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => setSelectedCategory(name)}
              className="flex flex-col items-center justify-center p-6 bg-white rounded-lg shadow hover:shadow-lg hover:bg-blue-50 transition w-full"
            >
              {Icon && <Icon className="w-12 h-12 text-blue-600 mb-2" />}
              <span className="text-sm font-semibold">{name}</span>
            </button>
          ))}
      </div>

      {/* 🔹 Products */}
      <h2 className="text-xl font-bold px-6 mt-6 mb-4">Fresh Recommendations</h2>
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((p) => (
          <Link
            key={p.id}
            to={`/product/${p.id}`}
            className="bg-white shadow rounded p-4 hover:shadow-xl transition block"
          >
            <img
              src={p.image}
              alt={p.title}
              className="w-full h-48 object-cover mb-3 rounded"
            />
            <h2 className="font-bold text-lg">{p.title}</h2>
            <p className="text-gray-600 text-sm">{p.category} · {p.location}</p>
            <p className="text-green-600 font-bold mt-2">{p.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
