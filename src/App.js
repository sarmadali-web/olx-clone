import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import ChatList from "./pages/ChatList";
import ChatBox from "./pages/ChatBox";
import Profile from "./pages/Profile";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import AuthForm from "./pages/AuthForm";

export default function App() {
  const location = useLocation();
  const hideNavbar = ["/signin", "/signup"].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/chats" element={<ChatList />} />
        <Route path="/chat/:id" element={<ChatBox />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/edit-product/:id" element={<EditProduct />} />
        <Route path="/signin" element={<AuthForm type="signin" />} />
        <Route path="/signup" element={<AuthForm type="signup" />} />
      </Routes>
    </>
  );
}
