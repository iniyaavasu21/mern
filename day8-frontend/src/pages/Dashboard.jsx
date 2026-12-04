
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <div className="dashboard">
      <h1>Welcome to Your Dashboard!</h1>

      <div className="dashboard-card">
        <h2>Hello, {user?.name || "User"}!</h2>
        <p>Email: {user?.email}</p>
        <p>Role: {user?.role}</p>
        <p>You have successfully logged in.</p>

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Dashboard;
