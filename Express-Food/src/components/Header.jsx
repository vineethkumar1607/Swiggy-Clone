// import { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import '../assets/css/Header.css';
import AuthButton from './AuthButton';
import { User, ShoppingCart } from 'lucide-react';

import { useSelector } from 'react-redux';


function Header() {
  // lifting the state up from the child component (AuthButton.jsx)
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  // const user = useContext(UserContext)

  //Subcribing to the store using selector
  const cartItems = useSelector((store) => store.cart.items)
  // console.log(cartItems)

  // useEffect(() => {

  // }, [isLoggedIn]);

  // const handleAuthChange = (loggedIn) => {
  //   setIsLoggedIn(loggedIn);
  // };
  return (
    <header className="header">
      <div className="logo-container">
        <Link to="/" aria-label="Home">
          <img
            src="https://media.istockphoto.com/id/1435983029/vector/food-delivery-logo-images.jpg?s=2048x2048&w=is&k=20&c=2ljx5GDBc2auaTWuhGHt_m62t7r5bmEOCZDJtXqZpIw="
            alt="FoodExpress Logo"
            className="logo"
          />
        </Link>
      </div>
      <nav aria-label="Main navigation">
        <ul className="nav-list">
          <li className="nav-item">
            <Link to="/" className="nav-link" aria-current="page">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link">About Us</Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link">Contact Us</Link>
          </li>
          <li className="nav-item">
            <Link to="/grocery" className="nav-link">Grocery</Link>
          </li>

          {/* Icon Navigation Items */}
          <li className="nav-icon-item">
            <Link to="/profile" className="nav-icon" aria-label="User profile">
              <User size={22} />
            </Link>
          </li>
          <li className="nav-icon-item">
            <Link to="/cart" className="nav-icon" aria-label="Shopping cart">
              <ShoppingCart size={22} />
              <span className="cart-count">{cartItems.length}</span>
            </Link>
          </li>
          {/* <li className="nav-auth-item">
            <AuthButton isLoggedIn={isLoggedIn} authChange={handleAuthChange} />
          </li>
          <li className="nav-auth-item">
            {user.userLoggedIn}
          </li> */}
        </ul>
      </nav>
    </header>
  );
}

export default Header;