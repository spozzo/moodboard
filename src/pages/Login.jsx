// This page allows a user to log in if they have already signed up

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import '../Login.css'

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState(null);

  // Allows a user to log in if their information is in the database
  function loginUser(e) {
    e.preventDefault();
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        navigate("/");
      })
      .catch((error) => {
        console.error(error.code, error.message);
        setErrorMessage(error.message);
      });
  }

  return (
    <main>
      <form>
        <label htmlFor="email">Email: </label>
        <input value={email} type="email" id="email" name="email"
          onChange={(e) => setEmail(e.target.value)} />
          <br/>
        <label htmlFor="password">Password: </label>
        <input value={password} type="password" id="password" name="password"
          onChange={(e) => setPassword(e.target.value)} />
        <br/>
        <br/>
        <button type="submit" onClick={loginUser}>Log in</button>
      </form>
      {errorMessage && <p className="error">{errorMessage}</p>}
    </main>
  );
}

export default Login;
