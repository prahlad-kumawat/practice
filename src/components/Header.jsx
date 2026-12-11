import { NavLink } from "react-router-dom";

function Header(props) {
  return (
    <>
      <header>
        <div className="center-wr">
          <div className="header-wr">
            <div className="logo">
              <h3>Logo</h3>
            </div>
            <nav className="navbar">
              <ul>
                <li>
                  <NavLink to="/">Home</NavLink>
                </li>
                <li>
                  <NavLink to="/about">About</NavLink>
                </li>
                <li>
                  <NavLink to="/blog">Blog</NavLink>
                </li>
                <li>
                  <NavLink to="/contact-us">Contact US</NavLink>
                </li>
                <li>
                  <NavLink to="/student-info">StudentInfo</NavLink>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
export default Header;
