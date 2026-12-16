// This component allows a user to navigate to different pages on the website

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import '../Navbar.css'

     
function NavBar() {
  const [user, setUser] = useState(null);

  // Checks if a user is logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        setUser(null);
      }
    });
    return unsubscribe;
  }, []);

  // Allows a user to logout of their account
  function logout() {
    signOut(auth).catch((error) => {
      console.error("Error logging out", error);
    });
  }
  
  // If a user is not logged in, the navbar will display options to navigate to the home page (via title), login, signup, and view saved moodboards (which would then prompt them to log in)
  if (user === null) {
    return (
      <nav>
        <header>
          <div className="header-container">
              <Link to="/" className="title">MOODBOARD-IFY</Link>
              <div className="tabs">
                  <button className="login"><Link to="/Login">login</Link></button>
                  <button><Link to="/signup">signup</Link></button>
                  <button><Link to="/moodboards">saved moodboards</Link></button>
              </div>
            </div>
            <h2 className="tagline">Input a color and receive a moodboard!</h2>
        </header>
      </nav>
    );
  }
  // If a user is logged in, the navbar will display options to navigate to the home page (via title), logout, or view saved moodboards
  return (
    <nav>
      <header>
                <div className="header-container">
                    <Link to="/" className="title">MOODBOARD-IFY</Link>
                    <div className="tabs">
          
                        <button className="logout" onClick={logout}>logout</button>
                        <button><Link to="/moodboards">saved moodboards</Link></button>
                         
                    </div>
                </div>
                <br/>
                <h2 className="tagline">Hello, {user.email}! - Input a color and receive a moodboard!</h2>
            </header>
    </nav>
  );
}

export default NavBar;
