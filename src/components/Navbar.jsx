import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import SearchIcon from "@mui/icons-material/Search";
import Paper from "@mui/material/Paper";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Drawer from "@mui/material/Drawer";

import { signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

import "./Navbar.css";

/* ======================
   DESKTOP NAV BUTTON (UNCHANGED)
   ====================== */
const RaceButton = ({ children, onClick }) => (
  <Button onClick={onClick} sx={{ backgroundColor: "transparent", padding: 0 }}>
    <span className="nav-hitbox">{children}</span>
  </Button>
);

const Navbar = ({ user, userRole, entryRole }) => {
  const navigate = useNavigate();
  const isLoggedIn = !!user;

  /* ROLE VIEW (UNCHANGED LOGIC) */
  const viewRole = isLoggedIn ? userRole : entryRole;
  const isBuyerView = viewRole === "buyer";
  const isSellerView = viewRole === "seller";

  /* MOBILE DRAWER */
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleMobile = () => setMobileOpen(v => !v);

  /* 🔁 SWITCH ROLE (NEW — SAFE) */
  const handleSwitchRole = () => {
    setMobileOpen(false);
    localStorage.removeItem("entryRole");
    navigate("/");
  };

  /* SEARCH (UNCHANGED) */
  const [searchText, setSearchText] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [cars, setCars] = useState([]);
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!isBuyerView) return;
    const fetchCars = async () => {
      const snap = await getDocs(collection(db, "cars"));
      setCars(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetchCars();
  }, [isBuyerView]);

  useEffect(() => {
    if (!searchText.trim()) {
      setResults([]);
      return;
    }
    const q = searchText.toLowerCase();
    setResults(
      cars.filter(c =>
        filterType === "brand"
          ? c.brand?.toLowerCase().includes(q)
          : filterType === "model"
          ? c.model?.toLowerCase().includes(q)
          : filterType === "price"
          ? c.price?.toString().includes(q)
          : c.brand?.toLowerCase().includes(q)
      )
    );
  }, [searchText, filterType, cars]);

  const sellerGuard = (path) => {
    setMobileOpen(false);
    if (!isLoggedIn) return navigate("/register");
    navigate(path);
  };

  const handleLogout = async () => {
    setMobileOpen(false);
    await signOut(auth);
    navigate("/login");
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{ backgroundColor: "#fff", color: "#000", borderBottom: "1px solid #000" }}
      >
        <Toolbar
          className="container-fluid"
          sx={{ display: "flex", justifyContent: "space-between", minHeight: 72 }}
        >
          {/* ================= LEFT ================= */}
          <Box className="d-flex align-items-center gap-3">
            <IconButton
              sx={{ color: "#000", display: { md: "none" } }}
              onClick={toggleMobile}
            >
              <MenuIcon />
            </IconButton>

            <RaceButton onClick={() => navigate("/home")}>Home</RaceButton>
            <RaceButton onClick={() => navigate("/cars")}>Cars</RaceButton>

            {isBuyerView && (
              <RaceButton onClick={() => navigate("/faqs")}>FAQs</RaceButton>
            )}

            {isSellerView && (
              <>
                <RaceButton onClick={() => sellerGuard("/dashboard")}>
                  Dashboard
                </RaceButton>
                <RaceButton onClick={() => sellerGuard("/analytics")}>
                  Analytics
                </RaceButton>
              </>
            )}
          </Box>

          {/* ================= CENTER SEARCH ================= */}
          {isBuyerView && (
            <Box sx={searchWrapper}>
              <Box sx={{ position: "relative", flex: 1 }}>
                <TextField
                  placeholder="Search cars"
                  size="small"
                  variant="standard"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  InputProps={{ disableUnderline: true }}
                  sx={searchInput}
                />

                {searchText && (
                  <Paper className="search-dropdown">
                    <List dense>
                      {results.slice(0, 6).map(car => (
                        <ListItemButton
                          key={car.id}
                          onClick={() => navigate(`/cars/${car.id}`)}
                        >
                          {car.brand} {car.model}
                        </ListItemButton>
                      ))}
                    </List>
                  </Paper>
                )}
              </Box>

              <TextField
                select
                size="small"
                variant="standard"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                InputProps={{ disableUnderline: true }}
                sx={filterInput}
              >
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="brand">Brand</MenuItem>
                <MenuItem value="model">Model</MenuItem>
                <MenuItem value="price">Price</MenuItem>
              </TextField>

              <IconButton sx={searchBtn}>
                <SearchIcon />
              </IconButton>
            </Box>
          )}

          {/* ================= RIGHT ================= */}
          <Box className="d-flex align-items-center gap-3">
            {/* 🔁 SWITCH ROLE — ALWAYS VISIBLE */}
            <RaceButton onClick={handleSwitchRole}>
              Switch Role
            </RaceButton>

            {!isLoggedIn ? (
              <>
                <RaceButton onClick={() => navigate("/login")}>Login</RaceButton>
                <RaceButton onClick={() => navigate("/register")}>Register</RaceButton>
              </>
            ) : (
              <>
                <RaceButton onClick={() => navigate("/myprofile")}>
                  MyProfile
                </RaceButton>
                <RaceButton onClick={handleLogout}>Logout</RaceButton>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* ================= MOBILE DRAWER ================= */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={toggleMobile}
        sx={{ display: { md: "none" } }}
      >
        <Box sx={{ width: 260, p: 2 }}>
          <List>
            <ListItemButton onClick={handleSwitchRole}>
              <ListItemText primary="Switch Role" />
            </ListItemButton>

            <ListItemButton onClick={() => { toggleMobile(); navigate("/home"); }}>
              <ListItemText primary="Home" />
            </ListItemButton>

            <ListItemButton onClick={() => { toggleMobile(); navigate("/cars"); }}>
              <ListItemText primary="Cars" />
            </ListItemButton>

            {isBuyerView && (
              <ListItemButton onClick={() => { toggleMobile(); navigate("/faqs"); }}>
                <ListItemText primary="FAQs" />
              </ListItemButton>
            )}

            {isSellerView && (
              <>
                <ListItemButton onClick={() => sellerGuard("/dashboard")}>
                  <ListItemText primary="Dashboard" />
                </ListItemButton>
                <ListItemButton onClick={() => sellerGuard("/analytics")}>
                  <ListItemText primary="Analytics" />
                </ListItemButton>
                <ListItemButton onClick={() => sellerGuard("/sell")}>
                  <ListItemText primary="Sell" />
                </ListItemButton>
              </>
            )}

            {!isLoggedIn ? (
              <>
                <ListItemButton onClick={() => { toggleMobile(); navigate("/login"); }}>
                  <ListItemText primary="Login" />
                </ListItemButton>
                <ListItemButton onClick={() => { toggleMobile(); navigate("/register"); }}>
                  <ListItemText primary="Register" />
                </ListItemButton>
              </>
            ) : (
              <>
                <ListItemButton onClick={() => { toggleMobile(); navigate("/myprofile"); }}>
                  <ListItemText primary="My Profile" />
                </ListItemButton>
                <ListItemButton onClick={handleLogout}>
                  <ListItemText primary="Logout" />
                </ListItemButton>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;

/* ======================
   INLINE STYLES (UNCHANGED)
   ====================== */
const searchWrapper = {
  display: "flex",
  alignItems: "center",
  border: "1px solid #000",
  borderRadius: "6px",
  minWidth: 420,
  height: 40
};

const searchInput = { flex: 1, paddingLeft: "8px" };
const filterInput = { minWidth: 90, borderLeft: "1px solid #000", paddingLeft: "8px" };
const searchBtn = { color: "#000", height: "100%", borderLeft: "1px solid #000" };
