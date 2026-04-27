import { Box, Grid, Typography, Container } from "@mui/material";

const products = [
  {
    title: "Nordic Chair",
    desc: "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio",
    img: "/src/assets/4.jpg",
  },
  {
    title: "Kruzo Aero Chair",
    desc: "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio",
    img: "/src/assets/5.jpg",
  },
  {
    title: "Ergonomic Chair",
    desc: "Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio",
    img: "/src/assets/6.jpg",
  },
];

export default function FinalSection() {
  return (
    <Box sx={{ bgcolor: "#f4f4f4", py: 8, px: 10}}>
      <Container  sx={{margin: "0 0", minWidth: "100%"}} >
        <Grid container spacing={4} alignItems="stretch">
          {products.map((product, i) => (
            <Grid item xs={4} key={i} sx={{maxWidth: "30%"}}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                {/* Images */}
                <Box
                  sx={{
                    width: 130,
                    height: 130,
                    flexShrink: 0,
                    borderRadius: "16px",
                    bgcolor: "#e2e8e6",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={product.img}
                    alt={product.title}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>

                {/* Text */}
                <Box>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "15px",
                      color: "#1e1e1e",
                      mb: 0.8,
                    }}
                  >
                    {product.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "13px",
                      color: "#6a6a6a",
                      lineHeight: 1.6,
                      mb: 1.5,
                    }}
                  >
                    {product.desc}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "#1e1e1e",
                      cursor: "pointer",
                      display: "inline-block",
                      "&:hover": {
                        textDecoration: "underline",
                      },
                    }}
                  >
                    Read More
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
