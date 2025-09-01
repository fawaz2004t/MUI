import React from "react";
import { Card, CardMedia, CardContent, Typography, CardActions, Button } from "@mui/material";
import type { Product } from "../types";  // 👈 type-only import
import { useCart } from "../context/CartContext";


interface ProductCardProps {
product: Product;
}


const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
const { addToCart } = useCart();


return (
<Card>
<CardMedia component="img" height="200" image={product.image} alt={product.name} />
<CardContent>
<Typography variant="h6">{product.name}</Typography>
<Typography variant="body2">{product.description}</Typography>
<Typography variant="subtitle1">${product.price.toFixed(2)}</Typography>
</CardContent>
<CardActions>
<Button variant="contained" onClick={() => addToCart(product)}>
Add to Cart
</Button>
</CardActions>
</Card>
);
};


export default ProductCard;