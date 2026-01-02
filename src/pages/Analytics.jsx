import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

const Analytics = () => {
  const [cars, setCars] = useState(0);
  const [requests, setRequests] = useState(0);
  const [approved, setApproved] = useState(0);

  useEffect(() => {
    const load = async () => {
      const c = await getDocs(
        query(collection(db, "cars"), where("sellerId", "==", auth.currentUser.uid))
      );
      setCars(c.size);

      const o = await getDocs(
        query(collection(db, "orders"), where("sellerId", "==", auth.currentUser.uid))
      );

      setRequests(o.size);
      setApproved(o.docs.filter(d => d.data().status === "approved").length);
    };
    load();
  }, []);

  return (
    <div style={styles.page}>
      <h2>Analytics</h2>

      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>{cars}</h3>
          <p>Cars Listed</p>
        </div>
        <div style={styles.card}>
          <h3>{requests}</h3>
          <p>Total Requests</p>
        </div>
        <div style={styles.card}>
          <h3>{approved}</h3>
          <p>Approved Visits</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

const styles = {
  page: { padding: 40, fontFamily: '"BBH Bartle", sans-serif' },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 30,
    marginTop: 30
  },
  card: {
    border: "1px solid #000",
    padding: 30,
    textAlign: "center"
  }
};

if (window.innerWidth <= 768) {
  styles.grid.gridTemplateColumns = "1fr";
}
