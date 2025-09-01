import React, { useState } from "react";
import { Container, Grid, CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { CartProvider } from "./context/CartContext";
import { products } from "./data/products";
import ProductCard from "./components/ProductCard";
import Header from "./components/Header";
import CartDrawer from "./components/CartDrawer";


const theme = createTheme();


const App: React.FC = () => {
const [cartOpen, setCartOpen] = useState(false);


return (
<ThemeProvider theme={theme}>
<CssBaseline />
<CartProvider>
<Header onCartOpen={() => setCartOpen(true)} />
<Container sx={{ mt: 4 }}>
<Grid container spacing={2}>
{products.map(product => (
<Grid item xs={12} sm={6} md={4} key={product.id}>
<ProductCard product={product} />
</Grid>
))}
</Grid>
</Container>
<CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
</CartProvider>
</ThemeProvider>
);
};


export default App;