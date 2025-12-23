import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserByEmail } from "../mockAPI/api";
import { Link } from "react-router-dom";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("All fields are required");
      return;
    }

    const user = await getUserByEmail(email);

    if (!user || user.password !== password) {
      setError("Invalid email or password");
      return;
    }

    
    if (email.endsWith("@admin.com")) {
      navigate("/Dashbord");
    } else if (email.endsWith("@user.com")) {
      navigate("/user");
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
      Login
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
      />
    </div>

    <div className="mb-4">
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="form-control form-control-lg"
      />
    </div>

    <button
      type="submit"
      className="btn btn-primary btn-lg w-100"
    >
      Login
    </button>
    <Link to="/signup">signup</Link>
   
  </form>
</div>

  );
}

// Add default export
export default Login;