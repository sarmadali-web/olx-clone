import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

export default function AuthForm() {
  const location = useLocation();
  const isSignup = location.pathname === "/signup";
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) navigate("/");
  }, [navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    setError("");
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (isSignup) {
      const { firstname, lastname, email, password, phone } = form;
      if (!firstname || !lastname || !email || !password || !phone) {
        return setError("Please fill in all fields.");
      }
      if (users.find((u) => u.email === email)) {
        return setError("User already exists with this email.");
      }

      const newUser = {
        id: Date.now(),
        ...form,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("users", JSON.stringify([...users, newUser]));
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      navigate("/");
    } else {
      const { email, password } = form;
      if (!email || !password) return setError("Please fill in all fields.");
      const user = users.find(
        (u) => u.email === email && u.password === password
      );
      if (!user) return setError("Invalid email or password.");
      localStorage.setItem("currentUser", JSON.stringify(user));
      navigate("/");
    }
  };

  // Decide which fields to show
  const fields = isSignup
    ? ["firstname", "lastname", "email", "password", "phone"]
    : ["email", "password"];

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">
          {isSignup ? "Signup" : "Signin"}
        </h2>

        {error && <p className="text-red-500 mb-3">{error}</p>}

        {fields.map((field, idx) => (
          <div key={idx} className="mb-3 relative">
            <input
              type={
                field === "password"
                  ? showPassword
                    ? "text"
                    : "password"
                  : field === "email"
                  ? "email"
                  : "text"
              }
              name={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
            {field === "password" && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-2 text-sm text-gray-500"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            )}
          </div>
        ))}

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {isSignup ? "Sign Up" : "Sign In"}
        </button>

        <p className="mt-3 text-center">
          {isSignup ? (
            <>
              Already have an account?{" "}
              <Link to="/signin" className="text-blue-600 hover:underline">
                Signin
              </Link>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <Link to="/signup" className="text-blue-600 hover:underline">
                Signup
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
