// This page allows a user to sign up using an email and password

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";


function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState(null);

  // Allows a user to signup with an email and password
  function signUpUser(e) {
    e.preventDefault();
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        navigate("/login");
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
        <input value={email} type="email" id="email" name="email" className="formInput"
          onChange={(e) => setEmail(e.target.value)} />
          <br/>
        <label htmlFor="password">Password: </label>
        <input value={password} type="password" id="password" name="password" className="formInput"
          onChange={(e) => setPassword(e.target.value)} />
        <br/>
        <br/> 
        <button type="submit" className="formButton" onClick={signUpUser}>Sign up</button>
      </form>
      {errorMessage && <p className="error">{errorMessage}</p>}
    </main>
  );
}

export default Signup;

