import { Badge, IconButton } from '@mui/material'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { CartContext } from '../context/CartProvider';
import { useContext } from 'react';


function CartIconButton() {
  const {cartData} = useContext(CartContext)
  return (
    <IconButton color="inherit">
      <Badge badgeContent={cartData?.length || 0} color="secondary">
        <ShoppingCartIcon />
      </Badge>
    </IconButton>
  )
}

export default CartIconButton