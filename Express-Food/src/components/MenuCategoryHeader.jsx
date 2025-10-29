import React from 'react';

const MenuCategoryHeader = ({ category, isExpanded, toggleCategory }) => {
  return (
    <h2 id={`accordion-collapse-heading-${category.id}`}>
      <button
        type="button"
        className={`flex items-center justify-between w-full p-5 font-medium rtl:text-right text-gray-500 border-b border-gray-200 ${
          isExpanded ? 'rounded-t-lg' : 'rounded-lg'
        } focus:ring-4 focus:ring-gray-200 hover:bg-gray-100 gap-3`}
        onClick={() => toggleCategory(category.id)}
        aria-expanded={isExpanded}
        aria-controls={`accordion-collapse-body-${category.id}`}
      >
        <span className='text-black'>{category.title} ({category.items.length})</span>
        <svg
          data-accordion-icon
          className={`w-3 h-3 shrink-0 ${isExpanded ? 'rotate-180' : ''}`}
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 10 6"
        >
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5 5 1 1 5"/>
        </svg>
      </button>
    </h2>
  );
};

export default MenuCategoryHeader;