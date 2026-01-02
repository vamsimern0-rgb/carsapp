import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  const handleBuyer = () => {
    localStorage.setItem("entryRole", "buyer");
    navigate("/home");
  };

  const handleSeller = () => {
    localStorage.setItem("entryRole", "seller");
    navigate("/home");
  };

  return (
    <Box
      position="relative"
      height="100vh"
      overflow="hidden"
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      {/* Background Video */}
      <Box
        component="video"
        autoPlay
        loop
        muted
        playsInline
        src="https://media.istockphoto.com/id/1677606070/video/close-up-salesperson-giving-car-keys-to-customer-shaking-hands.mp4?s=mp4-480x480-is&k=20&c=h3rSh5LZGBnyScihzEHIOTX0pNIeGmhd0aNyTUlzAWY="
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: {
            xs: "blur(1px)",   // mobile
            md: "blur(2px)",   // desktop unchanged
          },
          transform: "scale(1.06)",
          zIndex: 1,
        }}
      />

      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.55) 100%)",
          zIndex: 2,
        }}
      />

      {/* Content */}
      <Box
        zIndex={3}
        textAlign="center"
        color="#fff"
        maxWidth={640}
        px={{ xs: 2, md: 3 }}   // mobile padding added
      >
        <Typography
          variant="h3"
          fontWeight={600}
          letterSpacing={1}
          mb={2}
          sx={{
            fontFamily: '"BBH Bartle", sans-serif',
            fontSize: {
              xs: "1.8rem",   // mobile
              md: "3rem",     // desktop unchanged
            },
          }}
        >
          One Car Marketplace
        </Typography>

        <Typography
          variant="body1"
          mb={6}
          sx={{
            fontFamily: '"BBH Bartle", sans-serif',
            opacity: 0.95,
            fontSize: {
              xs: "0.95rem",  // mobile
              md: "1rem",     // desktop unchanged
            },
          }}
        >
          Buy and sell cars with confidence, clarity, and control.
        </Typography>

        {/* Buttons */}
        <Box
          display="flex"
          gap={3}
          justifyContent="center"
          flexDirection={{ xs: "column", md: "row" }} // 🔑 mobile stack
          alignItems="center"
        >
          <Button
            onClick={handleBuyer}
            sx={{
              px: 5,
              py: 1.8,
              width: { xs: "100%", md: "auto" }, // mobile full width
              maxWidth: 320,
              fontWeight: 600,
              color: "#fff",
              background: "rgba(255,255,255,0.22)",
              border: "1px solid rgba(255,255,255,0.4)",
              borderRadius: "14px",
              backdropFilter: "blur(12px)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
              textTransform: "none",
              transition: "all 0.25s ease",
              "&:hover": {
                background: "rgba(255,255,255,0.32)",
                transform: "translateY(-2px)",
              },
            }}
          >
            I’m a Buyer
          </Button>

          <Button
            onClick={handleSeller}
            sx={{
              px: 5,
              py: 1.8,
              width: { xs: "100%", md: "auto" }, // mobile full width
              maxWidth: 320,
              fontWeight: 500,
              color: "#fff",
              background: "rgba(0,0,0,0.25)",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "14px",
              backdropFilter: "blur(12px)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              textTransform: "none",
              transition: "all 0.25s ease",
              "&:hover": {
                background: "rgba(0,0,0,0.35)",
                transform: "translateY(-2px)",
              },
            }}
          >
            I’m a Seller
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Landing;
