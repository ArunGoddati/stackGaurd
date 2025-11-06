import { useNavigate } from "react-router-dom";

function WelcomePage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/signin");
  };

  return (
    <div className="container text-center mt-5">
      <h1>Welcome User</h1>
      <p>How are you doing today?</p>
      <button
        onClick={handleLogout}
        className="btn btn-danger mt-4 px-4 py-2"
      >
        Logout
      </button>
    </div>
  );
}

export default WelcomePage;