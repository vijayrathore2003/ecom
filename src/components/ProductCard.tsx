import { useContext } from 'react';
import { Card, CardContent, Typography, CardMedia, Button } from '@mui/material';
import { CartContext } from '../context/CartProvider';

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

function shortenDescription(str: string, wordLimit = 20) {
    const words = str.split(" ");
    if (words.length <= wordLimit) return str;
    return words.slice(0, wordLimit).join(" ") + "...";
}

const ProductCard = ({ info }: { info: IProductsData }) => {
    const { addToCart, cartData } = useContext(CartContext)
    
    return (
        <Card className="max-w-xs flex flex-col justify-evenly h-auto shadow-lg rounded-lg overflow-hidden border border-gray-200">
            <CardMedia
                component="img"
                alt={info.title}
                image={info.image}
                className="max-w-full h-40 object-cover"
            />
            <CardContent className="p-4">
                <Typography variant="h6" className="font-semibold text-lg text-gray-800 mb-2">
                    {shortenDescription(info.title, 4)}
                </Typography>
                <Typography variant="body2" className="text-gray-600 mb-4">
                    {shortenDescription(info.description)}
                </Typography>
                <Typography variant="h6" className="font-bold text-gray-800 mb-4">
                    ${info.price}
                </Typography>

                <Button variant="contained" color={cartData.includes(info.id) ? "error" : "primary"} className="w-full"
                    onClick={() => {
                        cartData.includes(info.id) ?
                            null : addToCart(info.id)
                    }}
                >
                    {
                        cartData.includes(info.id) ?
                            "Added" : "Add to Cart"
                    }
                </Button>

            </CardContent>
        </Card>
    );
};

export default ProductCard;
