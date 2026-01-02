import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  collection,
  getDocs,
  query,
  orderBy
} from "firebase/firestore";
import { db } from "../firebase";

const Cars = () => {
  const { brand } = useParams();
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const fetchCars = async () => {
      const q = query(collection(db, "cars"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      setCars(snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })));
    };
    fetchCars();
  }, []);

  const filteredCars = brand
    ? cars.filter(c => c.brand === brand)
    : cars;

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>
        {brand ? `${brand} Cars` : "All Cars"}
      </h1>

      <div style={styles.grid}>
        {filteredCars.map(car => (
          <div key={car.id} style={styles.card}>
            <img src={car.image} alt={car.brand} style={styles.image} />

            <div style={styles.body}>
              <h3>{car.brand}</h3>
              <p>₹{car.price}</p>
              <p style={{ opacity: 0.7 }}>{car.city}</p>

              <div style={styles.actions}>
                <button
                  style={styles.viewBtn}
                  onClick={() => navigate(`/cars/details/${car.id}`)}
                >
                  VIEW MORE
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cars;

/* ================= STYLES ================= */

const styles = {
  page: {
    padding: "80px 100px",
    fontFamily: '"BBH Bartle", sans-serif'
  },
  heading: {
    textAlign: "center",
    marginBottom: 60,
    fontSize: 42
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2,1fr)",
    gap: 60
  },
  card: {
    border: "1px solid rgba(0,0,0,0.15)",
    boxShadow: "0 12px 40px rgba(0,0,0,0.08)"
  },
  image: {
    width: "100%",
    height: 260,
    objectFit: "cover"
  },
  body: {
    padding: 24
  },
  actions: {
    marginTop: 20
  },
  viewBtn: {
    width: "100%",
    padding: "12px",
    background: "#000",
    color: "#fff",
    border: "none",
    letterSpacing: 1,
    cursor: "pointer"
  }
};
