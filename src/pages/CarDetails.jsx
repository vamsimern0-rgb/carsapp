import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  doc,
  getDoc,
  addDoc,
  collection,
  serverTimestamp
} from "firebase/firestore";
import { auth, db } from "../firebase";

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [car, setCar] = useState(null);
  const [visitDate, setVisitDate] = useState("");
  const [visitTime, setVisitTime] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCar = async () => {
      const snap = await getDoc(doc(db, "cars", id));
      if (snap.exists()) {
        setCar(snap.data());
      }
      setLoading(false);
    };
    fetchCar();
  }, [id]);

  const handleRequest = async () => {
    const user = auth.currentUser;
    if (!user) {
      navigate("/login");
      return;
    }

    if (!visitDate || !visitTime) {
      alert("Select visit date and time");
      return;
    }

    await addDoc(collection(db, "orders"), {
      carId: id,
      buyerId: user.uid,
      buyerEmail: user.email,
      sellerId: car.sellerId,
      sellerEmail: car.sellerEmail,
      visitDate,
      visitTime,
      status: "pending",
      carSnapshot: {
        brand: car.brand,
        price: car.price,
        city: car.city,
        image: car.image
      },
      createdAt: serverTimestamp()
    });

    alert("Visit request sent to seller");
    navigate("/myprofile");
  };

  if (loading) return null;
  if (!car) return <p>Car not found</p>;

  return (
    <div style={styles.page}>
      <div style={styles.grid}>
        <img src={car.image} alt={car.brand} style={styles.image} />

        <div>
          <h2 style={styles.title}>{car.brand}</h2>
          <p style={styles.price}>₹{car.price}</p>

          <div style={styles.meta}>
            <p>City: {car.city}</p>
            <p>Fuel: {car.fuel}</p>
            <p>Transmission: {car.transmission}</p>
            <p>KMs: {car.kms}</p>
            <p>Year: {car.year}</p>
          </div>

          <div style={styles.divider} />

          <h4>Request Visit</h4>

          <div style={styles.form}>
            <input
              type="date"
              value={visitDate}
              onChange={e => setVisitDate(e.target.value)}
            />
            <input
              type="time"
              value={visitTime}
              onChange={e => setVisitTime(e.target.value)}
            />
          </div>

          <button style={styles.buyBtn} onClick={handleRequest}>
            CONFIRM REQUEST
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;

/* ================= STYLES ================= */

const styles = {
  page: {
    padding: "80px 100px",
    fontFamily: '"BBH Bartle", sans-serif'
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1.2fr 1fr",
    gap: 60
  },
  image: {
    width: "100%",
    height: 420,
    objectFit: "cover"
  },
  title: {
    fontSize: 32,
    marginBottom: 10
  },
  price: {
    fontSize: 26,
    marginBottom: 20
  },
  meta: {
    lineHeight: 1.8,
    opacity: 0.8
  },
  divider: {
    height: 1,
    background: "rgba(0,0,0,0.2)",
    margin: "24px 0"
  },
  form: {
    display: "flex",
    gap: 20,
    marginBottom: 20
  },
  buyBtn: {
    padding: "14px",
    width: "100%",
    background: "#000",
    color: "#fff",
    border: "none",
    letterSpacing: 1,
    cursor: "pointer"
  }
};

/* ================= MOBILE ONLY ================= */
if (window.innerWidth <= 768) {
  styles.page.padding = "40px 20px";
  styles.grid.gridTemplateColumns = "1fr";
  styles.image.height = 260;
  styles.form.flexDirection = "column";
}
