import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = res.user;

      /* GET USER PROFILE */
      const snap = await getDoc(doc(db, "users", user.uid));

      let role = "buyer";

      if (snap.exists()) {
        role = snap.data().role || "buyer";

        /* UPDATE LAST LOGIN */
        await setDoc(
          doc(db, "users", user.uid),
          { lastLogin: serverTimestamp() },
          { merge: true }
        );
      }

      /* ROLE BASED REDIRECT */
      if (role === "seller") navigate("/sell");
      else navigate("/home");

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="login-container">
      <img
        src="https://images.pexels.com/photos/5543511/pexels-photo-5543511.jpeg"
        alt="AMG G63"
        className="login-bg"
      />

      <div className="login-overlay"></div>

      <div className="login-box">
        <h1 className="login-title">ACCESS</h1>

        <form className="login-form" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            className="login-input"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="login-input"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="login-forgot">
            <a href="#">Forgot password?</a>
          </div>

          <button className="login-btn">LOGIN</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
