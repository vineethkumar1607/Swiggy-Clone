
import { useState } from 'react';
import '../assets/css/AuthButton.css';

// props received from the parent component ( header.jsx)
// const AuthButton = ({isLoggedIn,authChange}) => {

const AuthButton = () => {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleAuthClick = () => {
        isLoggedIn ? handleLogout() : handleLogin()

    }

    const handleLogin = () => {
        //sends the true value to the parent component
        // authChange(true)
        setIsLoggedIn(true);
        // console.log("Logged In")
    }

    const handleLogout = () => {
      //sends the false value to the parent component
        // authChange(false)
        setIsLoggedIn(false);
        // console.log("logged Out")
    }
    return (
        <button onClick={handleAuthClick} className={`auth-button ${isLoggedIn ? "logout" : "login"}`}>
            {isLoggedIn ? "Logout" : "Login"}

        </button>
    )
}

export default AuthButton
