import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingCart } from 'lucide-react';
import { removeItem, clearCart, increaseQuantity, decreaseQuantity } from '../redux/cartSlice';
import { Link } from 'react-router-dom';

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();

  const handleRemoveItem = (itemId) => {
    dispatch(removeItem(itemId));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleIncreaseQuantity = (itemId) => {
    dispatch(increaseQuantity(itemId));
  };

  const handleDecreaseQuantity = (itemId) => {
    dispatch(decreaseQuantity(itemId));
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price || item.defaultPrice) * (item.quantity || 1), 0);
  };

  if (cartItems.length === 0) {
    return (
        <div/>
      
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 lg:p-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Cart Items Section */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Your Cart <span className="text-gray-500">({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})</span>
            </h2>
            <button
              onClick={handleClearCart}
              className="text-red-600 hover:text-red-800 text-sm flex items-center gap-1 transition-colors"
            >
              <Trash2 size={18} />
              <span>Clear All</span>
            </button>
          </div>

          <div className="space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 pb-6 border-b border-gray-100 last:border-b-0">
                {item.imageId && (
                  <div className="flex-shrink-0">
                    <img
                      src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/${item.imageId}`}
                      alt={item.name}
                      className="w-24 h-24 md:w-28 md:h-28 object-cover rounded-lg shadow-sm"
                    />
                  </div>
                )}
                
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between">
                    <h3 className="font-medium text-gray-900 text-lg">{item.name}</h3>
                    <span className="font-medium text-gray-800">
                      ₹{((item.price || item.defaultPrice) * (item.quantity || 1)).toFixed(2)}
                    </span>
                  </div>
                  
                  {item.description && (
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                  )}
                  
                  <div className="mt-auto pt-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-gray-200 rounded-full bg-white shadow-sm">
                        <button
                          onClick={() => handleDecreaseQuantity(item.id)}
                          className="px-3 py-1 text-gray-600 hover:text-gray-900 disabled:text-gray-300 transition-colors"
                          disabled={(item.quantity || 1) <= 1}
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-2 text-gray-800 font-medium w-6 text-center">{(item.quantity || 1)}</span>
                        <button
                          onClick={() => handleIncreaseQuantity(item.id)}
                          className="px-3 py-1 text-gray-600 hover:text-gray-900 transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-red-600 hover:text-red-800 text-sm flex items-center gap-1 transition-colors"
                      >
                        <Trash2 size={16} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary Section */}
        <div className="md:w-96">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-6">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">₹{calculateTotal().toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery Fee</span>
                <span className="font-medium">₹{calculateTotal() > 500 ? '0.00' : '50.00'}</span>
              </div>
              
              <div className="border-t border-gray-200 pt-4 mt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹{(calculateTotal() + (calculateTotal() > 500 ? 0 : 50)).toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button className="w-full mt-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2">
              <ShoppingCart size={18} />
              Proceed to Checkout
            </button>

            <div className="mt-4 text-center">
              <Link to="/" className="text-sm text-gray-500 hover:text-gray-700 flex items-center justify-center gap-1">
                <ArrowLeft size={14} />
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;