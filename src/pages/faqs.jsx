import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Container,
  Box
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import "bootstrap/dist/css/bootstrap.min.css";

const faqs = [
  { q: "How do I know the car condition is genuine?", a: "Each vehicle undergoes a certified multi-point inspection. Reports and real images are shared transparently before purchase." },
  { q: "Can I inspect or test drive the car?", a: "Yes. Buyers can schedule a test drive or physical inspection at the listed location." },
  { q: "Are all car documents verified?", a: "RC, insurance, ownership history, and challan records are verified using official RTO sources." },
  { q: "Is the listed price final?", a: "Prices are market-aligned based on condition and demand. Limited negotiation may be available for select vehicles." },
  { q: "Is the mileage accurate?", a: "Mileage is validated using service records, diagnostics, and physical wear indicators." },
  { q: "What payment options are supported?", a: "UPI, debit/credit cards, net banking, and secure bank transfers are accepted." },
  { q: "Is payment secure?", a: "Yes. All payments are encrypted and processed via RBI-compliant gateways." },
  { q: "Do you offer used car loans?", a: "Yes. Instant loan approvals are available through partner banks." },
  { q: "Does the car come with insurance?", a: "All cars include active insurance. Renewal or upgrades are optional." },
  { q: "Is warranty available on used cars?", a: "Selected vehicles include a 6-month engine and transmission warranty." },
  { q: "What happens after payment?", a: "RC transfer, insurance updates, and delivery coordination are initiated immediately." },
  { q: "How long does RC transfer take?", a: "Typically 15–30 working days depending on RTO timelines." },
  { q: "Will I receive RC transfer updates?", a: "Yes. Status updates are provided through notifications and dashboard tracking." },
  { q: "Is there a return option?", a: "Yes. A 7-day or 300 km trial period is offered, whichever comes first." },
  { q: "Are accidental or flood cars listed?", a: "No. Vehicles with major accident or flood damage are rejected." },
  { q: "Is home delivery available?", a: "Yes. Doorstep delivery is available in major cities." },
  { q: "How old are the listed cars?", a: "Most vehicles are between 2 to 7 years old." },
  { q: "Do you sell premium cars?", a: "Yes. BMW, Audi, Mercedes-Benz, and other luxury brands are available." },
  { q: "What if documentation is delayed?", a: "Our support team actively resolves delays and keeps buyers informed." },
  { q: "Is post-purchase support provided?", a: "Yes. Buyer support continues even after delivery." }
];

const Faq = () => {
  return (
    <Box sx={{ position: "relative", backgroundColor: "#000", minHeight: "100vh", overflow: "hidden" }}>
      
      {/* Background Question Symbols */}
      <Typography sx={{ position: "absolute", top: "8%", left: "10%", fontSize: "180px", color: "#fff", opacity: 0.05, fontWeight: 700 }}>
        ?
      </Typography>
      <Typography sx={{ position: "absolute", bottom: "18%", right: "12%", fontSize: "220px", color: "#fff", opacity: 0.06, fontWeight: 700 }}>
        ?
      </Typography>

      {/* Background Cars (FAQ Area Only) */}
      <img
        src="https://images.pexels.com/photos/1149831/pexels-photo-1149831.jpeg"
        alt="inspection"
        style={{ position: "absolute", top: "6%", left: "-6%", width: 460, opacity: 0.2 }}
      />
      <img
        src="https://pngimg.com/d/ferrari_PNG10647.png"
        alt="test-drive"
        style={{ position: "absolute", bottom: "8%", right: "-6%", width: 480, opacity: 0.22 }}
      />
      <img
        src="https://www.pngall.com/wp-content/uploads/10/Luxury-Car-PNG-Photo.png"
        alt="delivery"
        style={{ position: "absolute", top: "45%", right: "18%", width: 320, opacity: 0.18 }}
      />

      <Container maxWidth="md" sx={{ position: "relative", zIndex: 2, py: 8 }}>
        
        <Typography variant="h3" align="center" sx={{ color: "#fff", fontWeight: 700, mb: 1 }}>
          Buyer Questions & Answers
        </Typography>

        <Typography align="center" sx={{ color: "#aaa", mb: 5 }}>
          Transparent answers for confident used-car buying
        </Typography>

        {faqs.map((item, index) => (
          <Accordion key={index} sx={{ mb: 1.5, backgroundColor: "#fff", borderRadius: 1 }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography sx={{ fontWeight: 600 }}>{item.q}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography color="text.secondary">{item.a}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}

        {/* Buyer Support Section */}
        <Box
          sx={{
            position: "relative",
            mt: 10,
            p: { xs: 4, md: 6 },
            backgroundColor: "#0b0b0b",
            border: "1px solid #222",
            borderRadius: 2,
            overflow: "hidden"
          }}
        >
          {/* Background Support Word */}
          <Typography
            sx={{
              position: "absolute",
              top: "20%",
              left: "6%",
              fontSize: "150px",
              fontWeight: 700,
              color: "#fff",
              opacity: 0.035
            }}
          >
            SUPPORT
          </Typography>

          {/* Customer Support Image */}
          <img
            src="https://png.pngtree.com/png-vector/20231018/ourmid/pngtree-customer-care-asistance-png-image_10208998.png"
            alt="customer-support"
            style={{
              position: "absolute",
              right: "4%",
              bottom: "6%",
              width: 260,
              opacity: 0.5
            }}
          />

          <Box sx={{ position: "relative", zIndex: 1 }}>
            <Typography variant="overline" sx={{ color: "#fef7f7ff", letterSpacing: "0.15em" }}>
              CUSTOMER ASSISTANCE
            </Typography>

            <Typography variant="h5" sx={{ color: "#fff", fontWeight: 600, mt: 1, mb: 4 }}>
              Buyer Support & Help Desk
            </Typography>

            <Box className="row">
              <Box className="col-md-4 mb-3">
                <Typography sx={{ color: "#aaa", fontSize: 13 }}>SUPPORT LOCATION</Typography>
                <Typography sx={{ color: "#fff", fontWeight: 500 }}>Mogalrajpuram, Vijayawada, India</Typography>
              </Box>
              <Box className="col-md-4 mb-3">
                <Typography sx={{ color: "#aaa", fontSize: 13 }}>CONTACT NUMBER</Typography>
                <Typography sx={{ color: "#fff", fontWeight: 500 }}>+91 8466915913</Typography>
              </Box>
              <Box className="col-md-4 mb-3">
                <Typography sx={{ color: "#aaa", fontSize: 13 }}>AVAILABILITY</Typography>
                <Typography sx={{ color: "#fff", fontWeight: 500 }}>Mon – Sat | 10:00 AM – 7:00 PM</Typography>
              </Box>
            </Box>

            <Box sx={{ mt: 4, pt: 3, borderTop: "1px solid #222", maxWidth: 900 }}>
              <Typography sx={{ color: "#aaa" }}>
                Our buyer support team assists with vehicle verification, secure payments,
                RC transfer tracking, delivery coordination, and post-purchase assistance.
                Support continues beyond delivery to ensure a seamless ownership experience.
              </Typography>
            </Box>
          </Box>
        </Box>

      </Container>
    </Box>
  );
};

export default Faq;
