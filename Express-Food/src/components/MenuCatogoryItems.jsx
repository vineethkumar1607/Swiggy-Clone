import React from 'react';
import { useDispatch } from "react-redux";
import { addItems } from "../redux/cartSlice.js";
import { Plus } from 'lucide-react';

const MenuCategoryItems = ({ category, isExpanded }) => {
  const dispatch = useDispatch();

  if (!isExpanded) return null;

  const handleAddToCart = (item) => {
    dispatch(addItems(item)); // Dispatch the item to Redux store
  };

  return (
    <div
      id={`accordion-collapse-body-${category.id}`}
      className="p-5 border-b border-gray-200"
      aria-labelledby={`accordion-collapse-heading-${category.id}`}
    >
      <div className="space-y-4">
        {category.items.map((item) => (
          <div key={item.id} data-testid={`menu-item-${item.id}`} className="flex justify-between gap-4 pb-4 border-b border-gray-200 last:border-b-0">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="font-medium text-gray-900">
                  {item.name}
                </h4>
                {item.isVeg && <span className="flex-shrink-0 text-green-600 text-xs">🟢</span>}
              </div>
              <span className="block font-medium text-gray-800 mt-1">
                ₹{(item.price || item.defaultPrice).toFixed(2)}
              </span>
              {item.description && (
                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
              )}
            </div>

            <div className="flex-shrink-0 flex flex-col items-end gap-2">
              {item.imageId && (
                <img
                  src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_208,h_208,c_fit/${item.imageId}`}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
              )}

              {/* Single Add Button */}
              <button
                onClick={() => handleAddToCart(item)}
                className="flex items-center gap-1 text-sm text-green-600 hover:text-green-700 border border-green-600 hover:border-green-700 rounded-full px-3 py-1 transition-colors"
                aria-label={`Add ${item.name} to cart`}
              >
                <Plus className="w-4 h-4" />
                <span>ADD</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuCategoryItems;     