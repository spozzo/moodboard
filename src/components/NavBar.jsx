import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import '../Navbar.css'

     
function NavBar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is logged in
        setUser(user);
      } else {
        // No user is logged in
        setUser(null);
        // TODO 2c: send logged-out visitors to the /login page
      }
    });
    return unsubscribe;
  }, []);

  function logout() {
    signOut(auth).catch((error) => {
      console.error("Error logging out", error);
    });
  }
  

  if (user === null) {
    // TODO 2d: logged-out visitors now get sent to /login (TODO 2c), so this message
    // only flashes while Firebase checks who is logged in. Replace it with:
    //   <p>Checking your membership...</p>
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
