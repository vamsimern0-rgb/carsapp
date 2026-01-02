import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";

import Navbar from "./components/Navbar";
import Landing from "./components/Landing";

/* PAGES */
import Home from "./pages/Home";
import Cars from "./pages/Cars";
import CarDetails from "./pages/CarDetails";
import Faqs from "./pages/faqs";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Sell from "./pages/Sell";
import MyProfile from "./pages/MyProfile";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";



const App = () => {
  const location = useLocation();
  const hideNavbar = location.pathname === "/";

  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null); // buyer | seller

  /* ================= AUTH + ROLE ================= */
  useEffect(() => {
    const unsub = auth.onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);

      if (!currentUser) {
        setUserRole(null);
        return;
      }

      const snap = await getDoc(doc(db, "users", currentUser.uid));
      if (snap.exists()) {
        setUserRole(snap.data().role);
      }
    });

    return () => unsub();
  }, []);

  return (
    <>
      {!hideNavbar && (
        (!user || userRole) && (
          <Navbar
            user={user}
            userRole={userRole}
            entryRole={localStorage.getItem("entryRole")}
          />
        )
      )}

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />

        {/* CARS */}
        <Route path="/cars" element={<Cars />} />
        <Route path="/cars/:brand" element={<Cars />} />
        <Route path="/cars/details/:id" element={<CarDetails />} />

        <Route path="/faqs" element={<Faqs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* SELLER ROUTES */}
        <Route
          path="/sell"
          element={userRole === "seller" ? <Sell /> : <Register />}
        />
        <Route
          path="/dashboard"
          element={userRole === "seller" ? <Dashboard /> : <Register />}
        />
        <Route
          path="/analytics"
          element={userRole === "seller" ? <Analytics /> : <Register />}
        />

        <Route path="/myprofile" element={<MyProfile />} />
      </Routes>
    </>
  );
};

export default App;
