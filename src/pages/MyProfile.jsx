import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  getDocs,
  query,
  where,
  doc,
  getDoc
} from "firebase/firestore";

const MyProfile = () => {
  const [role, setRole] = useState(null);
  const [userData, setUserData] = useState(null);
  const [orders, setOrders] = useState([]);
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const load = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const userSnap = await getDoc(doc(db, "users", user.uid));
      const data = userSnap.data();
      setUserData(data);
      setRole(data.role);

      if (data.role === "buyer") {
        const q = query(
          collection(db, "orders"),
          where("buyerId", "==", user.uid)
        );
        const snap = await getDocs(q);
        setOrders(snap.docs.map(d => d.data()));
      }

      if (data.role === "seller") {
        const carSnap = await getDocs(
          query(collection(db, "cars"), where("sellerId", "==", user.uid))
        );
        setCars(carSnap.docs.map(d => d.data()));

        const orderSnap = await getDocs(
          query(collection(db, "orders"), where("sellerId", "==", user.uid))
        );
        setOrders(orderSnap.docs.map(d => d.data()));
      }
    };

    load();
  }, []);

  if (!role || !userData) return null;

  return (
    <div style={styles.page}>
      {/* PROFILE HEADER */}
      <div style={styles.header}>
        <div style={styles.avatar}>
          {userData.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2>{userData.name || "User"}</h2>
          <p style={{ opacity: 0.7 }}>{userData.email}</p>
          <span style={styles.roleBadge}>{role.toUpperCase()}</span>
        </div>
      </div>

      {/* BUYER VIEW */}
      {role === "buyer" && (
        <>
          <h3 style={styles.sectionTitle}>My Visit Requests</h3>

          {orders.length === 0 && (
            <p style={styles.muted}>No visit requests yet</p>
          )}

          {orders.map((o, i) => (
            <div key={i} style={styles.card}>
              <img src={o.carSnapshot.image} alt="" style={styles.thumb} />
              <div>
                <h4>{o.carSnapshot.brand}</h4>
                <p>₹{o.carSnapshot.price}</p>
                <p>
                  Visit: {o.visitDate} at {o.visitTime}
                </p>
                <span
                  style={{
                    ...styles.status,
                    background:
                      o.status === "approved"
                        ? "#16a34a"
                        : o.status === "rejected"
                        ? "#dc2626"
                        : "#000"
                  }}
                >
                  {o.status.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </>
      )}

      {/* SELLER VIEW */}
      {role === "seller" && (
        <>
          <h3 style={styles.sectionTitle}>My Cars</h3>

          <div style={styles.grid}>
            {cars.map((c, i) => (
              <div key={i} style={styles.carCard}>
                <img src={c.image} alt="" style={styles.carImage} />
                <div style={{ padding: 12 }}>
                  <h4>{c.brand}</h4>
                  <p>₹{c.price}</p>
                  <p style={styles.muted}>{c.city}</p>
                </div>
              </div>
            ))}
          </div>

          <h3 style={styles.sectionTitle}>Buyer Requests</h3>

          {orders.map((o, i) => (
            <div key={i} style={styles.card}>
              <div>
                <h4>{o.carSnapshot.brand}</h4>
                <p>Buyer: {o.buyerEmail}</p>
                <p>
                  {o.visitDate} @ {o.visitTime}
                </p>
              </div>
              <span style={styles.status}>{o.status.toUpperCase()}</span>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default MyProfile;

/* ================= STYLES ================= */

const styles = {
  page: {
    padding: "40px 60px",
    fontFamily: '"BBH Bartle", sans-serif'
  },
  header: {
    display: "flex",
    gap: 20,
    alignItems: "center",
    marginBottom: 40
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: "50%",
    background: "#000",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 28,
    fontWeight: 600
  },
  roleBadge: {
    display: "inline-block",
    marginTop: 6,
    padding: "4px 12px",
    border: "1px solid #000",
    fontSize: 12,
    letterSpacing: 1
  },
  sectionTitle: {
    marginTop: 40,
    marginBottom: 20,
    fontSize: 22
  },
  card: {
    display: "flex",
    gap: 20,
    border: "1px solid rgba(0,0,0,0.15)",
    padding: 16,
    marginBottom: 16
  },
  thumb: {
    width: 120,
    height: 80,
    objectFit: "cover"
  },
  status: {
    padding: "6px 12px",
    color: "#fff",
    fontSize: 12,
    letterSpacing: 1,
    alignSelf: "center"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 24
  },
  carCard: {
    border: "1px solid rgba(0,0,0,0.15)"
  },
  carImage: {
    width: "100%",
    height: 160,
    objectFit: "cover"
  },
  muted: {
    opacity: 0.6,
    fontSize: 14
  }
};

/* MOBILE ONLY */
if (window.innerWidth <= 768) {
  styles.page.padding = 20;
  styles.grid.gridTemplateColumns = "1fr";
  styles.card.flexDirection = "column";
}
