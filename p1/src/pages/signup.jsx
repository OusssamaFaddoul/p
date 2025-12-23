import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser, getUserByEmail } from "../mockAPI/api";
import { Link } from 'react-router-dom';


export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Basic validation
    if (!email || !password) {
      setError("All fields are required");
      setLoading(false);
      return;
    }

    if (!email.endsWith("@admin.com") && !email.endsWith("@user.com")) {
      setError("Email must end with @admin.com or @user.com");
      setLoading(false);
      return;
    }

    // Role logic
    const role = email.endsWith("@admin.com") ? "admin" : "user";

    try {
      // Check if user already exists
      const existingUser = await getUserByEmail(email);

      if (existingUser) {
        setError("Account already exists");
        setLoading(false);
        return;
      }

      // Create user (email + password + role)
      await createUser({
        email,
        password,
        role,
      });

      alert("Account created successfully!");
      navigate("/login"); // go to login
    } catch (err) {
      console.error(err);
      setError("Failed to create account. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
  <form
    onSubmit={handleSubmit}
    className="p-4 bg-white border rounded-4 shadow"
    style={{ width: "380px" }}
  >
    <h2 className="text-center fw-bold mb-4">
      Create Account
    </h2>

    {error && (
      <div className="alert alert-danger text-center py-2">
        {error}
      </div>
    )}

    <div className="mb-3">
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="form-control form-control-lg"
        disabled={loading}
      />
    </div>

    <div className="mb-4">
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="form-control form-control-lg"
        disabled={loading}
      />
    </div>

    <button
      type="submit"
      className="btn btn-success btn-lg w-100"
      disabled={loading}
    >
      {loading ? "Creating Account..." : "Sign Up"}
    </button>
    <Link className="mt-3" to="/login">login</Link>
  </form>
</div>

  );
}


