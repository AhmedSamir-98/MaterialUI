import { Box, Grid, Typography, Container } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import AutorenewOutlinedIcon from "@mui/icons-material/AutorenewOutlined";

const features = [
  { icon: <LocalShippingOutlinedIcon />, title: "Fast & Free Shipping" },
  { icon: <ShoppingBagOutlinedIcon />, title: "Easy to Shop" },
  { icon: <SupportAgentOutlinedIcon />, title: "24/7 Support" },
  { icon: <AutorenewOutlinedIcon />, title: "Hassle Free Returns" },
];

export default function Sect3() {
  const descText =
    "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.";

  return (
    <Box sx={{ py: 10, px: 0, mx: 0, bgcolor: "#f5f5f5", overflow: "hidden", maxWidth: "100%" }}>
      <Container maxWidth="lg" sx={{mx: 10}}>
        <Grid container  spacing={2} alignItems="center" wrap="nowrap">

          {/* LEFT SIDE */}
          <Grid item xs={6} sx={{maxWidth: "55%"}}>
            <Typography
              variant="h3"
              sx={{ fontWeight: 600, mb: 2, color: "#2f2f2f" }}
            >
              Why Choose Us
            </Typography>
            <Typography
              sx={{
                color: "#6a6a6a",
                mb: 6,
                maxWidth: "100%",
                lineHeight: 1.8,
              }}
            >
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </Typography>

   
            <Grid container spacing={4}>
              {features.map((item, i) => (
                <Grid item xs={6} key={i} sx={{maxWidth: "40%"}}>
                  <Box sx={{ mb: 2 }}>
                    <Box
                      sx={{
                        position: "relative",
                        width: 40,
                        height: 40,
                        mb: 2,
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          right: 0,
                          bottom: 0,
                          width: 35,
                          height: 35,
                          borderRadius: "50%",
                          bgcolor: "#dce5e4",
                          zIndex: 1,
                        }}
                      />
                      <Box sx={{ position: "relative", zIndex: 2 }}>
                        {item.icon}
                      </Box>
                    </Box>

                    <Typography
                      sx={{ fontWeight: 600, mb: 1, color: "#2f2f2f" }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "#6a6a6a",
                        fontSize: "14px",
                        lineHeight: 1.6,
                      }}
                    >
                      {descText}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* RIGHT SIDE */}

          <Box sx={{ position: "relative" }}>

        
            <Box
              component="img"
              src="/src/assets/Screenshot 2026-04-27 151030.jpg"
              sx={{
                width: "100%",
                height: "auto",
                borderRadius: "20px",
                position: "relative",
                zIndex: 1,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                marginLeft: "100px"
              }}
            />
          </Box>
          <Grid />
        </Grid>
      </Container>
    </Box>
  );
}
