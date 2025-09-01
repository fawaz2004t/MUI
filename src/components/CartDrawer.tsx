import React from "react";
import { Drawer, List, ListItem, ListItemText, IconButton, Typography, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import { useCart } from "../context/CartContext";


interface CartDrawerProps {
open: boolean;
onClose: () => void;
}


const CartDrawer: React.FC<CartDrawerProps> = ({ open, onClose }) => {
const { items, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();
const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);


return (
<Drawer anchor="right" open={open} onClose={onClose}>
<List sx={{ width: 300, p: 2 }}>
<Typography variant="h6">Shopping Cart</Typography>
{items.length === 0 ? (
<Typography sx={{ mt: 2 }}>Your cart is empty.</Typography>
) : (
items.map(item => (
<ListItem key={item.id} secondaryAction={
<>
<IconButton onClick={() => increaseQuantity(item.id)}><AddIcon /></IconButton>
<IconButton onClick={() => decreaseQuantity(item.id)}><RemoveIcon /></IconButton>
<IconButton onClick={() => removeFromCart(item.id)}><DeleteIcon /></IconButton>
</>
}>
<ListItemText primary={`${item.name} x${item.quantity}`} secondary={`$${(item.price * item.quantity).toFixed(2)}`} />
</ListItem>
))
)}
<Typography variant="subtitle1" sx={{ mt: 2 }}>Subtotal: ${subtotal.toFixed(2)}</Typography>
<Button variant="contained" sx={{ mt: 2 }} fullWidth>
Checkout
</Button>
</List>
</Drawer>
);
};


export default CartDrawer;