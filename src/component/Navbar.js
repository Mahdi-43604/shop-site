import { faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/shopConntext";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
    const { cartItems } = useContext(ShopContext)
    const { logout, user } = useContext(AuthContext)
    const totalCount = cartItems?.reduce((total, item) => { return total + item.count; }, 0);

    const logoutHandler = () => {
        if (window.confirm("میخواهید خارج شوید؟"))
            logout()
    }


    return (
        <div className="navbar navbar-dark bg-dark navbar-expand shadow-lg" >
            {user && <button className="btn btn-sm btn-card btn-outline-dark btn-light fw-semibold mx-1 mx-md-3" style={{ transform: "translateY(-2px)", transition: "all 0.3s ease-in-out" }} onClick={logoutHandler} >logout</button>}
            <div className="container">
                <a className="navbar-brand">Mahdi Malek Mohammadi</a>
                <ul className="navbar-nav">
                    <li className="nav-item">
                        {!user ? <Link to="/login" className="nav-link">Login</Link> : <div className="text-light nav-link"></div>}
                    </li>
                    <li className="nav-item">
                        {(user?.role === "admin") ? <Link to="/admin" className="nav-link">admin: <strong>{user?.username}</strong></Link> : <div className="nav-link">{user?.username} </div>}
                    </li>
                    <li className="nav-item">
                        <Link to="/" className="nav-link ">Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/store" className="nav-link">Shop</Link>
                    </li>
                    {user?.role === "user" && <li className="nav-item">
                        <Link to="/cart" className="nav-link">
                            <FontAwesomeIcon icon={faShoppingCart} />
                            {totalCount > 0 && <span className="cart-items-count">{totalCount}</span>}
                        </Link>
                    </li>}
                </ul>
            </div>
        </div>
    )
}
export default Navbar;