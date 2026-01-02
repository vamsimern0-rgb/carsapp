import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "../firebase";
import "./Home.css";

const brands = [
  { name: "BMW", logo: "https://cdn.worldvectorlogo.com/logos/bmw-logo.svg" },
  { name: "Mercedes", logo: "https://cdn.worldvectorlogo.com/logos/mercedes-benz-9.svg" },
  { name: "Kia", logo: "https://cdn.worldvectorlogo.com/logos/kia-4.svg" },
  { name: "Tata", logo: "https://cdn.worldvectorlogo.com/logos/tata-1.svg" },
  { name: "Suzuki", logo: "https://cdn.worldvectorlogo.com/logos/suzuki-2.svg" },
  { name: "Toyota", logo: "https://cdn.worldvectorlogo.com/logos/toyota-1.svg" },
  { name: "Skoda", logo: "https://cdn.worldvectorlogo.com/logos/skoda-auto.svg" },
  { name: "Volkswagen", logo: "https://cdn.worldvectorlogo.com/logos/volkswagen-9.svg" },
  { name: "Renault", logo: "https://cdn.worldvectorlogo.com/logos/renault-3.svg" },
  { name: "Nissan", logo: "https://cdn.worldvectorlogo.com/logos/nissan-6.svg" },
  { name: "Audi", logo: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Audi_logo_detail.svg" },
  { name: "MG", logo: "https://cdn.worldvectorlogo.com/logos/mg-1.svg" },
  { name: "Mahindra", logo: "https://cdn.worldvectorlogo.com/logos/mahindra.svg" },
  { name: "Hyundai", logo: "https://cdn.worldvectorlogo.com/logos/hyundai.svg" }
];

const Home = () => {
  const navigate = useNavigate();
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [latestCars, setLatestCars] = useState([]);
  const carouselRef = useRef(null);
  const [hoverTile, setHoverTile] = useState(null);

  const handleBrandClick = (brand) => {
    setSelectedBrand(brand);
    brand === "All" ? navigate("/cars") : navigate(`/cars/${brand}`);
  };

  /* FETCH LATEST CARS */
  useEffect(() => {
    const fetchLatestCars = async () => {
      const q = query(
        collection(db, "cars"),
        orderBy("createdAt", "desc"),
        limit(8)
      );
      const snapshot = await getDocs(q);
      setLatestCars(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchLatestCars();
  }, []);

  /* AUTO SCROLL */
  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    const interval = setInterval(() => {
      container.scrollLeft += 1;
      if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
        container.scrollLeft = 0;
      }
    }, 50);

    return () => clearInterval(interval);
  }, [latestCars]);

  return (
    <div style={{ fontFamily: '"BBH Bartle", sans-serif', fontStyle: "normal" }}>
      
      {/* ================= HERO SECTION ================= */}
      <div className="home-container">
        <img src="https://png.pngtree.com/png-vector/20240712/ourmid/pngtree-detailed-3d-model-of-v8-engine-with-visible-exhaust-pipe-and-png-image_13065007.png" className="bg-image engine" alt="" />
        <img src="https://png.pngtree.com/png-vector/20250128/ourmid/pngtree-car-tires-rubber-treads-stack-black-automotive-images-png-image_15353598.png" className="bg-image tyres" alt="" />
        <img src="https://png.pngtree.com/png-clipart/20250131/original/pngtree-car-gear-lever-png-image_20357281.png" className="bg-image detail-one" alt="" />
        <img src="https://png.pngtree.com/png-vector/20230906/ourmid/pngtree-car-steering-wheel-png-image_9996075.png" className="bg-image detail-two" alt="" />

        <div className="home-content">
          <h1 style={{ fontSize: 56, fontWeight: 500, lineHeight: 1.1 }}>
            Premium Automotive Experience Beyond
          </h1>
          <p style={{ fontSize: 18, opacity: 0.85, letterSpacing: "0.6px" }}>
            • Engineering • Performance <br /> • Precision
          </p>
        </div>
      </div>

      {/* ================= IMAGE TILE SECTION ================= */}
<section
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    margin: 0,
  }}
>
  {[
    {
      title: "QUALIFIED PREOWNED",
      bg: "https://media.istockphoto.com/id/1158846718/photo/electric-sports-car-gets-charged-with-solar-power-outside-as-the-sun-sets.jpg?s=612x612&w=0&k=20&c=ExhmQQAcf5COZvh37E9Z1-KobWxQkQQ5yvK4Qmmx2ag=",
    },
    {
      title: "OWNERSHIP",
      bg: "https://media.istockphoto.com/id/1615911783/photo/futuristic-electric-car-with-gradient-color-painting-isloated-on-black-background.jpg?s=612x612&w=0&k=20&c=yQLYLIbKKuu6j8mgGgWvwl6DqL08qNPPyQSO5pUXt0k="
    },
    {
      title: "BESPOKE",
      bg: "https://media.istockphoto.com/id/972420164/vector/realistic-blue-sport-car-view-with-unlocked-headlights-in-the-dark.jpg?s=612x612&w=0&k=20&c=ke1HT4_p9fz1pC0FwLQV2SrfgvxIxFe45FNRGSTxWkY=",
    },
    {
      title: "PREMIUM",
      bg: "https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg",
    },
  ].map((item, i) => (
    <div
      key={i}
      onMouseEnter={() => setHoverTile(i)}
      onMouseLeave={() => setHoverTile(null)}
      style={{
        height: 360,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background luxury image */}
      <img
        src={item.bg}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: hoverTile === i ? "scale(1.06)" : "scale(1)",
          transition: "transform 0.9s ease",
        }}
      />

      {/* Light overlay for text clarity */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.25))",
          zIndex: 1,
        }}
      />

      {/* Foreground image */}
      <img
        src="/section.PNG"
        alt=""
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: hoverTile === i ? "scale(1.08)" : "scale(1)",
          transition: "transform 0.6s ease",
        }}
      />

      {/* Title */}
      <h2
        style={{
          position: "absolute",
          bottom: 36,
          left: 36,
          zIndex: 3,
          fontSize: hoverTile === i ? 34 : 28,
          fontWeight: 500,
          letterSpacing: "2px",
          color: "#111",
          textShadow: "0 6px 20px rgba(0,0,0,0.25)",
          transition: "all 0.4s ease",
        }}
      >
        {item.title}
      </h2>
    </div>
  ))}
</section>



      {/* ================= BRAND FILTER ================= */}
      <section className="brand-section" style={{ marginTop: 40 }}>
        <h2 style={{ fontSize: 32, fontWeight: 500 }}>Browse by Brand</h2>
        <div className="brand-grid">
          <button
            className={`brand-btn ${selectedBrand === "All" ? "active" : ""}`}
            onClick={() => handleBrandClick("All")}
          >
            All Brands
          </button>

          {brands.map((brand) => (
            <button
              key={brand.name}
              className={`brand-btn ${selectedBrand === brand.name ? "active" : ""}`}
              onClick={() => handleBrandClick(brand.name)}
            >
              <img src={brand.logo} alt={brand.name} />
              <span>{brand.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ================= RECENTLY ADDED ================= */}
      <section className="carousel-section" style={{ marginTop: 40 }}>
        <h2 style={{ fontSize: 30, fontWeight: 500 }}>Recently Added Cars</h2>
        <div className="carousel-track" ref={carouselRef}>
          {latestCars.map(car => (
            <div
              key={car.id}
              className="carousel-card"
              style={{
                boxShadow: "0 14px 40px rgba(0,0,0,0.35)",
                transition: "transform 0.35s ease"
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-10px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
              onClick={() => navigate("/cars")}
            >
              <img src={car.image} alt={car.brand} />
              <div className="carousel-body">
                <h4 style={{ fontSize: 18, fontWeight: 500 }}>{car.brand}</h4>
                <p style={{ fontSize: 16 }}>₹{car.price}</p>
                <span style={{ fontSize: 13, opacity: 0.7 }}>{car.city}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer
        style={{
          background: "radial-gradient(circle at top, #111 0%, #000 70%)",
          color: "#fff",
          padding: "60px 100px 40px",
          marginTop: 0
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 80,
            borderBottom: "1px solid rgba(255,255,255,0.2)",
            paddingBottom: 40
          }}
        >
          <div>
            <p style={{ opacity: 0.6 }}>Models</p>
            <p>Brand</p>
            <p>Purchase</p>
            <p>Current Offers</p>
          </div>

          <div>
            <p style={{ opacity: 0.6 }}>Catalogues</p>
            <p>Dealer Locator</p>
            <p>Build Your Own</p>
          </div>

          <div>
            <p>Press Releases (Media)</p>
            <p>Contact Us</p>
            <p>Bluetooth Compatibility</p>
          </div>

          <div>
            <p>Stay up to date</p>
            <div
              style={{
                border: "1px solid rgba(255,255,255,0.5)",
                padding: "14px 18px",
                display: "flex",
                justifyContent: "space-between",
                cursor: "pointer"
              }}
            >
              <span style={{ fontSize: 13, letterSpacing: 1 }}>
                SUBSCRIBE TO OUR NEWSLETTER
              </span>
              <span>›</span>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            padding: "20px 0",
            borderBottom: "1px solid rgba(255,255,255,0.2)"
          }}
        >
          <div>🇮🇳 INDIA</div>

          <div style={{ textAlign: "center" }}>
            <p style={{ marginBottom: 8 }}>Follow us on social</p>
            <div style={{ display: "flex", justifyContent: "center", gap: 18 }}>
              <img src="/icons/facebook.svg" alt="" height={18} />
              <img src="/icons/x.svg" alt="" height={18} />
              <img src="/icons/youtube.svg" alt="" height={18} />
              <img src="/icons/instagram.svg" alt="" height={18} />
              <img src="/icons/tiktok.svg" alt="" height={18} />
            </div>
          </div>

          <div style={{ textAlign: "right" }}>
            <p>Legal Notes and Privacy Policies</p>
            <p>Cookies Settings</p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 24,
            opacity: 0.6
          }}
        >
        </div>
      </footer>
    </div>
  );
};

export default Home;
