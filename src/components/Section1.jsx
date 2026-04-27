import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Grid,
  Box,
  IconButton,
  Link,
  Stack,
} from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";

function LandingPage() {
  const navLinks = [
    "Home",
    "Shop",
    "About us",
    "Services",
    "Blog",
    "Contact us",
  ];

  return (
    <Box
      sx={{
        bgcolor: "#3b5d50",
        minHeight: "80vh",
        color: "white",
        width: "100%",
        margin: 0,
        padding: 0,
      }}
    >

      <AppBar
        position="static"
        elevation={0}
        sx={{ bgcolor: "transparent", pt: 2 }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              Furni.
            </Typography>

            <Stack direction="row" spacing={3} alignItems="center">
              {navLinks.map((link) => (
                <Link
                  key={link}
                  href="#"
                  underline="none"
                  sx={{
                    color: "white",
                    opacity: link === "Home" ? 1 : 0.7,
                    fontWeight: 500,
                    fontSize: "0.9rem",
                    position: "relative",
                    "&::after":
                      link === "Home"
                        ? {
                            content: '""',
                            position: "absolute",
                            bottom: -8,
                            left: 0,
                            width: "100%",
                            height: "4px",
                            bgcolor: "#f9bf29",
                          }
                        : {},
                  }}
                >
                  {link}
                </Link>
              ))}
              <IconButton color="inherit">
                <PersonOutlineOutlinedIcon />
              </IconButton>
              <IconButton color="inherit">
                <ShoppingCartOutlinedIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth={false} sx={{ px: 10, mt: 5, pb: 0 }}>

        <Grid container spacing={12} alignItems="center">
          
          <Grid item xs={12} md={5} sx={{ pl: { md: 10 }, pr: { md: 5 } }}>
            <Typography
              variant="h2"
              sx={{ fontWeight: 700, mb: 3, fontSize: "3.5rem" }}
            >
              Modern Interior <br /> Design Studio
            </Typography>
            <Typography
              sx={{ opacity: 0.7, mb: 4, maxWidth: "450px", lineHeight: 1.8 }}
            >
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </Typography>
            <Stack direction="row" spacing={2}>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#f9bf29",
                  color: "#2f2f2f",
                  borderRadius: "30px",
                  px: 4,
                  py: 1.5,
                  fontWeight: "bold",
                }}
              >
                SHOP NOW
              </Button>
              <Button
                variant="outlined"
                sx={{
                  color: "white",
                  borderColor: "rgba(255,255,255,0.3)",
                  borderRadius: "30px",
                  px: 4,
                }}
              >
                EXPLORE
              </Button>
            </Stack>
          </Grid>

      
          <Grid
            item
            xs={12}
            md={7}
            sx={{
              position: "relative",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <Box
              component="img"
              src="src/assets/Screenshot 2026-04-27 130406.jpg"
              alt="Modern Green Sofa"
              sx={{
                width: "100%",
                maxWidth: "600px",
                height: "auto",
                display: "block",
    
                transform: "translateY(80px)",
                zIndex: 2,
              }}
            />

      
            <Box
              sx={{
                position: "absolute",
                top: "0",
                right: "10%",
                width: "350px",
                height: "350px",
                backgroundImage:
                  "radial-gradient(rgba(255,255,255,0.1) 2px, transparent 2px)",
                backgroundSize: "25px 25px",
                zIndex: 1,
              }}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default LandingPage;
