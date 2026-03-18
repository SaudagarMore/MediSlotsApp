import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };


  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/"> MediSlots  </Link>
        <div>
          {user ? (
            <>
              <span className="text-white me-3">  Welcome {user.name}   </span>
              <button className="btn btn-light btn-sm" onClick={handleLogout} >
                Logout  </button>
            </>
          ) : (
            <>
              <Link className="btn btn-light btn-sm me-2" to="/Login">  Login  </Link>
              <Link className="btn btn-warning btn-sm" to="/register">  Register   </Link>
            </>
          )}
        </div>
      </div>
    </nav>);
}