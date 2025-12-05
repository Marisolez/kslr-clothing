import { Link, Outlet } from "react-router-dom";
import CrwnLogo from '../../assets/crown.svg?react'


const Navigation = () => {
  return (
    <>
      <div className="navigation">
        <Link className="logo-container" to='/'>
          <CrwnLogo className='logo'/>
        </Link>

        <div className="nav-links-container">
          <Link className="nav-link" to="/shop">
            SHOP
          </Link>
          <Link className="nav-link" to="/shop">
            ABOUT
          </Link>
          <Link className="nav-link" to="/shop">
            SIGN IN
          </Link>
        </div>
      </div>
      <Outlet />
    </>
  );
};

export default Navigation;
