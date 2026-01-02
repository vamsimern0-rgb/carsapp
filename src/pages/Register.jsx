import React, { useEffect, useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";
import "./Register.css";

/* ================= SAVE USER ================= */
const saveUserToDB = async (user, extraData) => {
  await setDoc(
    doc(db, "users", user.uid),
    {
      email: user.email,
      ...extraData,
      createdAt: serverTimestamp()
    },
    { merge: true }
  );
};

const Register = () => {
  const navigate = useNavigate();

  // 🔒 ROLE COMES FROM LANDING (SINGLE SOURCE)
  const role = localStorage.getItem("entryRole") || "buyer";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(30);

  /* ================= MOBILE WATCH ================= */
  useEffect(() => {
    if (mobile.length === 10) {
      setShowOtp(true);
      setTimer(30);
    } else {
      setShowOtp(false);
      setOtp("");
    }
  }, [mobile]);

  /* ================= OTP TIMER ================= */
  useEffect(() => {
    if (!showOtp) return;

    if (timer === 0) {
      setShowOtp(false);
      setOtp("");
      return;
    }

    const interval = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [showOtp, timer]);

  /* ================= REGISTER ================= */
  const handleRegister = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      const res = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = res.user;

      // ✅ SAVE ROLE + USER DATA (CRITICAL FIX)
      await saveUserToDB(user, {
        name,
        mobile,
        role // buyer | seller
      });

      // ✅ ROLE-BASED REDIRECT
      if (role === "seller") navigate("/sell");
      else navigate("/home");

    } catch (error) {
      alert(error.message);
    }
  };

  /* ================= UI ================= */
  return (
    <div className="register-container">
      <img
        src="https://images.pexels.com/photos/248539/pexels-photo-248539.jpeg"
        alt="Luxury Car Showroom"
        className="register-bg"
      />

      <div className="register-overlay"></div>

      <div className="register-box">
        <h1 className="register-title">
          CREATE <br /> ACCESS
        </h1>

        <p className="register-subtitle">
          Join the premium driving experience
        </p>

        <form className="register-form" onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Full Name"
            className="register-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="register-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Mobile Number"
            className="register-input"
            value={mobile}
            maxLength={10}
            onChange={(e) =>
              setMobile(e.target.value.replace(/\D/g, ""))
            }
            required
          />

          {showOtp && (
            <div className="otp-wrapper">
              <input
                type="text"
                placeholder="Enter OTP"
                className="register-input"
                value={otp}
                maxLength={6}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, ""))
                }
              />
              <span className="otp-timer">
                00:{timer < 10 ? `0${timer}` : timer}
              </span>
            </div>
          )}

          <input
            type="password"
            placeholder="Password"
            className="register-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="register-login-link">
            <a href="/login">Login</a>
          </div>

          <button className="register-btn">
            REGISTER AS {role.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
