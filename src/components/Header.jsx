import { useEffect, useState } from "react";
import logo from "../assets/logo.jpg";


const Header = ( {setMenuOpen} ) => {

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handlescroll = () => {
      
      setIsScrolled(window.scrollY > 0)};
      window.addEventListener("scroll", handlescroll);
      return () => window.removeEventListener("scroll", handlescroll);
  
      }, []);

  return (
    <>
      <div className={`blog-header ${isScrolled ? "scrolled" : ""}`}>
        <div className="mobile-menu">
          <i className="fa-solid fa-bars" onClick={() => setMenuOpen(true)}></i>
        </div>

        <div className="blog-header-left">
          <img src={logo} alt="logo" />
          <p>Blog</p>

          <div className="blog-header-search desktop-search">
            <input type="text" placeholder="What do you want to read?" />
            <i className="fa-brands fa-sistrix"></i>
          </div>
        </div>

        <div className="blog-header-right">
          <p>
            <a href="#">Sign In</a>
          </p>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="blog-header-search mobile-search">
        <input type="text" placeholder="What do you want to read?" />
        <i className="fa-brands fa-sistrix"></i>
      </div>

      
    </>
  );
};

export default Header;
