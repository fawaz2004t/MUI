import React from "react";
import { AppBar, Toolbar, Typography, IconButton, Badge } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useCart } from "../context/CartContext";


interface HeaderProps {
onCartOpen: () => void;
}


const Header: React.FC<HeaderProps> = ({ onCartOpen }) => {
const { items } = useCart();


return (
<AppBar position="sticky">
<Toolbar>
<Typography variant="h6" sx={{ flexGrow: 1 }}>
MyShop
</Typography>
<IconButton color="inherit" onClick={onCartOpen}>
<Badge badgeContent={items.reduce((sum, i) => sum + i.quantity, 0)} color="error">
<ShoppingCartIcon />
</Badge>
</IconButton>
</Toolbar>
</AppBar>
);
};


export default Header;