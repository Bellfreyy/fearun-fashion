
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const links = [
    { label: "EDIÇÕES", path: "/editions" },
    { label: "EDITORIAIS", path: "/editorials" },
    { label: "MODELOS", path: "/models" },
    { label: "SOBRE", path: "/about" },
  ];

  return (
    <header className={`ff-header ${isScrolled ? "scrolled" : ""}`}>
      <NavLink to="/" className="ff-logo">
        FEARUN <span>FASHION</span>
      </NavLink>

      <nav className="ff-navigation">
        {links.map((item) => (
          <NavLink key={item.path} to={item.path}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

export default Header;
