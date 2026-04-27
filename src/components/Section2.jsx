import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";

const products = [
  {
    title: "Nordic Chair",
    price: "$50.00",
    image: "/src/assets/Screenshot 2026-04-27 143538.jpg", 
  },
  {
    title: "Kruzo Aero Chair",
    price: "$78.00",
    image: "/src/assets/Screenshot 2026-04-27 143608.jpg",
  },
  {
    title: "Ergonomic Chair",
    price: "$43.00",
    image: "/src/assets/Screenshot 2026-04-27 143620.jpg",
  },
];

export default function HeroSection() {
  return (
    <Box
      sx={{
        backgroundColor: "#f5f5f5",
        py: 8,
        px: { xs: 3, md: 10 },
      }}
    >
      <Grid container spacing={4} alignItems="center">
        {/* Left Content */}
        <Grid item xs={12} md={4}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 600, mb: 2, lineHeight: 1.3 }}
          >
            Crafted with <br /> excellent material.
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: "#777", mb: 3, lineHeight: 1.7 }}
          >
            Donec vitae odio quis nisl dapibus malesuada.
            <br />
            Nullam ac aliquet velit. Aliquam vulputate velit
            <br />
            imperdiet dolor tempor tristique.
          </Typography>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#222",
              borderRadius: "30px",
              px: 4,
              py: 1,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#000",
              },
            }}
          >
            Explore
          </Button>
        </Grid>

        {/* Right Products */}
        <Grid
          item
          xs={12}
          md={8}
          sx={{
            pl: { md: 30 },
          }}
        >
          <Grid container spacing={8} justifyContent="center">
            {products.map((item, index) => (
              <Grid item xs={12} sm={4} key={index}>
                <Card
                  elevation={0}
                  sx={{
                    background: "transparent",
                    textAlign: "center",
                  }}
                >
                  <CardMedia
                    component="img"
                    image={item.image}
                    alt={item.title}
                    sx={{
                      height: 220,
                      objectFit: "contain",
                      mb: 2,
                    }}
                  />

                  <CardContent sx={{ p: 0 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                      {item.title}
                    </Typography>

                    <Typography
                      variant="subtitle2"
                      sx={{ fontWeight: 700, mt: 1 }}
                    >
                      {item.price}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
