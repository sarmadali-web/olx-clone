import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleSignOut = () => {
    // later you’ll integrate Firebase/Express auth
    localStorage.removeItem("currentUser");
    navigate("/signin");
  };

  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-blue-600">
        BUY IT
      </Link>

      {/* Right side links */}
      <div className="flex items-center gap-4">
        <Link to="/chats" className="text-gray-700 hover:text-blue-600">
          Chat
        </Link>
        <Link to="/profile" className="text-gray-700 hover:text-blue-600">
          Profile
        </Link>
        <Link to="/my-products" className="text-gray-700 hover:text-blue-600">
          My Products
        </Link>
        <Link
          to="/add-product"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Sell
        </Link>

        {/* Sign out */}
        <button
          onClick={handleSignOut}
          className="text-red-600 font-semibold hover:text-red-700"
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
}
