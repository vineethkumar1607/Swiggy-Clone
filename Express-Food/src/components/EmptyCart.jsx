import { ShoppingCart,ArrowLeft  } from 'lucide-react';
import { Link } from 'react-router';

const EmptyCart = () => {

    return (
        <>
            <div className='flex flex-col items-center justify-center min-h-[60vh] p-6 text-center'>
                <div className='bg-gray-200 p-6 rounded-full mb-6'>
                    <ShoppingCart className='w-16 h-16 text-orange' />
                </div>
                <h2 className='text-2xl font-bold mb-4 text-gray-800'>Your cart is empty</h2>
                <p className='text-gray-500'>You have not added anything to the cart. Please explore our restuarants and add some delicious items to the cart</p>
                <Link to="/" className='flex bg-green-500 text-white p-4 rounded-lg gap-2 hover:bg-green-600 transition-colors mt-4 ' ><ArrowLeft/> Browse Restaurants
                </Link>

            </div>
        </>
    )
}
export default EmptyCart;