
import { Link } from 'react-router-dom';
import '../assets/css/Card.css';
import { Star } from 'lucide-react';
import withOpenStatus from './WithOpenStatus';


function BaseCard({ imageUrl, title, description, rating, restaurantId }) {

  return (
    <Link to={`/restaurants/${restaurantId}`} className="card-link">
      <div data-testid= "restaurantId" className="card">
        <img src={imageUrl} alt={title} className="card-image" />
        <div className="card-content">
          <h3 className="card-title">{title}</h3>
          <p className="card-description">{description}</p>
      
          <div className="card-footer">
            {rating && (
              <div className="card-rating">
                <Star size={16} /> {rating}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default withOpenStatus(BaseCard);