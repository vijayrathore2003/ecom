import './App.css'
import ProductCard from './components/ProductCard';
import { AppBar, Box, Toolbar, Typography } from '@mui/material';
import CartIconButton from './components/CartIconButton';
import useFetch from './hooks/useFetch';
import { useContext } from 'react';
import { CartContext } from './context/CartProvider';

interface IProductsData {
  id: string
  title: string
  price: string
  description: string
  category: string
  image: string
  rating: {
    rate: string
    count: string
  }
}

function App() {
  const { loading, data, error } = useFetch('https://fakestoreapi.com/products')


  return (
    <>
      <Box>
        <AppBar position="fixed">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              E-Commerce Application
            </Typography>
            <CartIconButton />
          </Toolbar>
        </AppBar>
      </Box>
      <div className='flex flex-wrap gap-5 justify-evenly mt-10'>

        {
          loading && <div>loading...</div>
        }

        {
          error && <div className='text-red-500'>Something went wrong...</div>
        }

        {
          data && Array.isArray(data) &&
          data.map((info: IProductsData) =>
          (
            <>
              <ProductCard info={info} key={info.id} />
            </>
          )
          )
        }
      </div>

    </>
  )
}

export default App
