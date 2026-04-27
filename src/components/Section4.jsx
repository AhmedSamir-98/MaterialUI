import { Box, Grid, Typography, Container, Button } from "@mui/material";
import FiberManualRecordOutlinedIcon from "@mui/icons-material/FiberManualRecordOutlined";

const bulletPoints = [
  "Donec vitae odio quis nisl dapibus malesuada",
  "Donec vitae odio quis nisl dapibus malesuada",
  "Donec vitae odio quis nisl dapibus malesuada",
  "Donec vitae odio quis nisl dapibus malesuada",
];

export default function Sec4() {
  return (
    <Box sx={{ bgcolor: "#f4f4f4", py: 8, overflow: "hidden" }}>
      <Container maxWidth="lg" sx={{mx: 10}}>
        <Grid container spacing={6} alignItems="center" wrap="nowrap" >
          {/* LEFT SIDE */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: "relative", height: 620, minWidth: "700px" }}>

              {/* Large background image */}
              <Box
                component="img"
                src="src/assets/1.jpg"
                alt="Sofa room"
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "72%",
                  height: "75%",
                  objectFit: "cover",
                  borderRadius: "16px",
          
                  zIndex: 1,
                }}
              />

              {/* Top Image */}
              <Box
                component="img"
                src="/src/assets/2.jpg"
                alt="Modern interior"
                sx={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "42%",
                  height: "38%",
                  objectFit: "cover",
                  borderRadius: "16px",
                 
                  zIndex: 2,
                }}
              />

              {/* Bottom Image */}
              <Box
                component="img"
                src="/src/assets/3.jpg"
                alt="Stool"
                sx={{
                  position: "absolute",
                  bottom: 82,
                  left: "30%",
                  width: "52%",
                  height: "58%",
                  objectFit: "cover",
                  borderRadius: "16px",
          
                  zIndex: 3,
                  boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
                }}
              />
            </Box>
          </Grid>

          {/* RIGHT SIDE */}
          <Grid item xs={6} sx={{maxWidth: "40%", marginLeft: "500px" }}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                color: "#1e1e1e",
                mb: 3,
                lineHeight: 1.25,
                fontSize: { xs: "1.8rem", md: "2.4rem" },
              }}
            >
              We Help You Make Modern Interior Design
            </Typography>

            <Typography
              sx={{
                color: "#6a6a6a",
                lineHeight: 1.85,
                mb: 4,
                fontSize: "15px",
              }}
            >
              Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio
              quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam
              vulputate velit imperdiet dolor tempor tristique. Pellentesque
              habitant morbi tristique senectus et netus et malesuada
            </Typography>

            <Grid container spacing={1} sx={{ mb: 5 }}>
              {bulletPoints.map((point, i) => (
                <Grid item xs={6} key={i}>
                  <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                    <FiberManualRecordOutlinedIcon
                      sx={{ fontSize: 14, mt: "4px", color: "#1e1e1e", flexShrink: 0 }}
                    />
                    <Typography
                      sx={{ fontSize: "14px", color: "#4a4a4a", lineHeight: 1.6 }}
                    >
                      {point}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Button
              variant="contained"
              sx={{
                bgcolor: "#1e1e1e",
                color: "#fff",
                borderRadius: "50px",
                px: 4,
                py: 1.5,
                fontSize: "15px",
                fontWeight: 500,
                textTransform: "none",
                "&:hover": {
                  bgcolor: "#333",
                },
              }}
            >
              Explore
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
