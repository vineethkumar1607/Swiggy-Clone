import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const OrderSummary = ({ calculateTotal }) => {
  const subtotal = calculateTotal();
  const deliveryFee = subtotal > 500 ? 0 : 50;
  const total = subtotal + deliveryFee;

  return (
    <div className="md:w-96">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-6">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h3>

        <div className="space-y-4">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Delivery Fee</span>
            <span className="font-medium">₹{deliveryFee.toFixed(2)}</span>
          </div>

          <div className="border-t border-gray-200 pt-4 mt-2">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <button className="w-full mt-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2">
          <ShoppingCart size={18} />
          Proceed to Checkout
        </button>

        <div className="mt-4 text-center">
          <Link 
            to="/" 
            className="text-sm text-gray-500 hover:text-gray-700 flex items-center justify-center gap-1"
          >
            <ArrowLeft size={14} />
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;