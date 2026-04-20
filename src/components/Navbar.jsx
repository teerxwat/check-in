import { NavLink, useNavigate } from "react-router-dom";
import "../style/navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="lg-nav-wrap">
      <nav className="lg-nav" aria-label="Primary">
        <div className="lg-nav-center">
          {/* LEFT */}
          <div className="lg-left">
            <img
              src="src/assets/622122-removebg-preview.png"
              alt="LG"
              className="lg-logo-img"
            />
          </div>

          {/* MIDDLE */}
          <div className="lg-mid">
            <div className="lg-nav-links">
              <NavLink
                to="/listRoom"
                end
                className={({ isActive }) =>
                  `lg-nav-link ${isActive ? "active" : ""}`
                }
              >
                Dashboard
              </NavLink>

              {/* ✅ เปลี่ยนจาก /home -> /setting */}
              <NavLink
                to="/setting"
                className={({ isActive }) =>
                  `lg-nav-link ${isActive ? "active" : ""}`
                }
              >
                Setting
              </NavLink>

              {/* <NavLink
                to="/listedit"
                className={({ isActive }) =>
                  `lg-nav-link ${isActive ? "active" : ""}`
                }
              >
                Manage
              </NavLink> */}
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg-right">
            <div className="lg-nav-actions">
              <button
                className="lg-nav-btn danger"
                type="button"
                onClick={() => {
                  localStorage.removeItem("token");
                  navigate("/", { replace: true });
                }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
