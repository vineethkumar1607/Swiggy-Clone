import { useState } from 'react';
import MenuCategoryHeader from '../components/MenuCategoryHeader';
import MenuCategoryContent from './MenuCatogoryItems';

const MenuItemsAccordion = ({ menuCategories }) => {
  const [expandedCategories, setExpandedCategories] = useState([]);


  // toggle to check if that catogory is open or close
  // const toggleCategory =(id)=>{
  //   setExpandedCategories(prev =>
  //     prev.includes(id) ? prev.filter(catId => catId !== id) : [...prev,id]
  //   )
  // }

  // toggle to open that particular category

  const toggleCategory = (id) => {
    setExpandedCategories(prev => prev.includes(id) ? [] : [id])
  }


  return (
    <div id="accordion-collapse" data-accordion="collapse" className="space-y-2">
      {menuCategories.map((category) => (

        <div key={category.id} className="border border-gray-200 rounded-lg">
          
          <MenuCategoryHeader
            category={category}
            isExpanded={expandedCategories.includes(category.id)}
            toggleCategory={toggleCategory}
          />
          <MenuCategoryContent
            category={category}
            isExpanded={expandedCategories.includes(category.id)}
          />
        </div>
      ))}
    </div>
  );
};

export default MenuItemsAccordion;