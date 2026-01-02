import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/* ================= FIREBASE ================= */
import { auth, db } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { collection, addDoc, Timestamp } from "firebase/firestore";

/* ================= MUI ================= */
import {
  Box,
  Button,
  TextField,
  Typography,
  Modal
} from "@mui/material";

/* ================= CLOUDINARY ================= */
const CLOUD_NAME = "dseg1zzoe";
const UPLOAD_PRESET = "car-images"; // unsigned preset (IMPORTANT)

const uploadToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);
  formData.append("folder", "cars");

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData
    }
  );

  const data = await res.json();

  if (!data.secure_url) {
    throw new Error("Image upload failed");
  }

  return data.secure_url;
};

const Sell = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [imageFiles, setImageFiles] = useState([]);
  const [openPopup, setOpenPopup] = useState(false);

  const [formData, setFormData] = useState({
    brand: "",
    price: "",
    year: "",
    insurance: "",
    noc: "",
    rcBook: "",
    kms: "",
    fuel: "",
    transmission: "",
    city: "",
    googleMapLink: "" // ✅ NEW
  });

  /* ================= AUTH CHECK ================= */
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        navigate("/register");
      } else {
        setUser(currentUser);
      }
    });

    return () => unsub();
  }, [navigate]);

  /* ================= HANDLERS ================= */
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (imageFiles.length === 0) {
      alert("At least one car image is required");
      return;
    }

    if (imageFiles.length > 5) {
      alert("Maximum 5 images allowed");
      return;
    }

    try {
      /* 1️⃣ Upload images */
      const uploadedImages = await Promise.all(
        imageFiles.map((file) => uploadToCloudinary(file))
      );

      /* 2️⃣ Save to Firestore */
      await addDoc(collection(db, "cars"), {
        ...formData,
        images: uploadedImages,
        image: uploadedImages[0],
        sellerId: user.uid,
        sellerEmail: user.email,
        status: "available",        // ✅ consistency
        createdAt: Timestamp.now()
      });

      /* 3️⃣ RESET FORM */
      setFormData({
        brand: "",
        price: "",
        year: "",
        insurance: "",
        noc: "",
        rcBook: "",
        kms: "",
        fuel: "",
        transmission: "",
        city: "",
        googleMapLink: ""
      });
      setImageFiles([]);

      /* 4️⃣ SUCCESS POPUP */
      setOpenPopup(true);

      /* 5️⃣ REDIRECT */
      setTimeout(() => {
        setOpenPopup(false);
        navigate("/cars");
      }, 2200);

    } catch (error) {
      alert("Upload failed. Check Cloudinary preset.");
    }
  };

  /* ================= UI ================= */
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#fff",
        color: "#000",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 700,
          border: "1px solid #000",
          p: 4
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          SELL YOUR CAR
        </Typography>

        <Typography sx={{ fontSize: 14, mb: 4, opacity: 0.7 }}>
          Add verified details to start marketing instantly
        </Typography>

        <form onSubmit={handleSubmit}>
          <Button
            variant="outlined"
            component="label"
            sx={{
              borderColor: "#000",
              color: "#000",
              mb: 3,
              width: "100%"
            }}
          >
            Upload Car Images (Max 5)
            <input
              type="file"
              hidden
              multiple
              accept="image/*"
              onChange={(e) => {
                const files = Array.from(e.target.files);
                if (files.length > 5) {
                  alert("Maximum 5 images allowed");
                  return;
                }
                setImageFiles(files);
              }}
            />
          </Button>

          {[
            { name: "brand", label: "Brand" },
            { name: "price", label: "Price (₹)" },
            { name: "year", label: "Year of Manufacture" },
            { name: "kms", label: "Kilometers Driven" },
            { name: "fuel", label: "Fuel Type" },
            { name: "transmission", label: "Transmission" },
            { name: "insurance", label: "Insurance Status" },
            { name: "noc", label: "NOC Available" },
            { name: "rcBook", label: "RC Book Available" },
            { name: "city", label: "City" },
            { name: "googleMapLink", label: "Google Maps Location Link" } // ✅ NEW
          ].map((field) => (
            <TextField
              key={field.name}
              fullWidth
              required
              name={field.name}
              label={field.label}
              value={formData[field.name]}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
          ))}

          <Button
            type="submit"
            fullWidth
            sx={{
              mt: 3,
              background: "#000",
              color: "#fff",
              py: 1.5,
              fontWeight: 600,
              "&:hover": { background: "#111" }
            }}
          >
            START MARKETING
          </Button>
        </form>
      </Box>

      {/* ================= SUCCESS POPUP ================= */}
      <Modal open={openPopup}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%) scale(1)",
            background: "#16a34a",
            color: "#fff",
            px: 6,
            py: 4,
            borderRadius: 2,
            animation: "pop 0.5s ease-out"
          }}
        >
          <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
            Your car is now public 🚗
          </Typography>
        </Box>
      </Modal>

      <style>
        {`
          @keyframes pop {
            0% { transform: translate(-50%, -50%) scale(0.6); opacity: 0; }
            100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          }
        `}
      </style>
    </Box>
  );
};

export default Sell;
