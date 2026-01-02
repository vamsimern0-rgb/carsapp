// Dashboard.jsx
import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  updateDoc,
  doc
} from "firebase/firestore";

const Dashboard = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const q = query(
        collection(db, "orders"),
        where("sellerId", "==", auth.currentUser.uid)
      );
      const snap = await getDocs(q);
      setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetch();
  }, []);

  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, "orders", id), { status });
    setOrders(o =>
      o.map(i => (i.id === id ? { ...i, status } : i))
    );
  };

  return (
    <div style={styles.page}>
      <h2>Seller Dashboard</h2>

      {orders.map(o => (
        <div key={o.id} style={styles.card}>
          <img src={o.carSnapshot.image} alt="" style={styles.image} />
          <div>
            <h4>{o.carSnapshot.brand}</h4>
            <p>Buyer: {o.buyerEmail}</p>
            <p>{o.visitDate} @ {o.visitTime}</p>
            <p>Status: <b>{o.status}</b></p>

            {o.status === "pending" && (
              <div style={styles.actions}>
                <button onClick={() => updateStatus(o.id, "approved")}>
                  ACCEPT
                </button>
                <button onClick={() => updateStatus(o.id, "rejected")}>
                  REJECT
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;

const styles = {
  page: { padding: 40, fontFamily: '"BBH Bartle", sans-serif' },
  card: {
    display: "grid",
    gridTemplateColumns: "200px 1fr",
    gap: 24,
    border: "1px solid rgba(0,0,0,0.15)",
    padding: 16,
    marginBottom: 20
  },
  image: { width: "100%", height: 140, objectFit: "cover" },
  actions: { display: "flex", gap: 12, marginTop: 10 }
};

if (window.innerWidth <= 768) {
  styles.card.gridTemplateColumns = "1fr";
}
