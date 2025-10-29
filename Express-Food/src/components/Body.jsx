import React, { useEffect, useState,  } from 'react';
import "../assets/css/Body.css";
import ThrottledButton from '../components/ThrottledButton';
import Card from '../components/Card';
import ShimmerUI from './Shimmer';
import SearchBar from '../components/Searchbar';
import useOnlineStatus from '../utils/useOnlineStatus';


const Body = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFiltered, setIsFiltered] = useState(false);

  const online = useOnlineStatus();
  

  useEffect(() => {
    if (!online) {
      setError("You are offline. Please check your internet connection.");
      setLoading(false);
      return;
    }

   const fetchData = async () => {
  try {
    setLoading(true);
    setError(null);

    // const apiUrl = 'https://www.swiggy.com/mapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=17.4924864&lng=78.3987161&carousel=true&third_party_vendor=1';
    // const apiUrl = 'https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.4833526&lng=78.3870668&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING';

    const apiUrl = 'http://localhost:5000/api/restaurants';
    
    // Using corsproxy.io as the proxy
    // const proxyUrl = `https://api.corsproxy.io/?${encodeURIComponent(apiUrl)}`;
    
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Directly parsing the response as JSON (no .contents property)
    const data = await response.json();
    // console.log(data)


    const restaurants = data?.data?.cards?.find(
      card => card?.card?.card?.id === 'restaurant_grid_listing' || 
             card?.card?.card?.id === 'top_brands_for_you'
    )?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

    if (!restaurants.length) {
      throw new Error('No restaurants found in the response');
    }

    const formatted = restaurants.map(({ info }) => ({
      id: info?.id,
      title: info?.name,
      imageUrl: info?.cloudinaryImageId
        ? `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${info.cloudinaryImageId}`
        : 'https://via.placeholder.com/300',
      description: info?.cuisines?.join(', '),
      rating: info?.avgRating,
      area: info?.areaName,
      deliveryTime: info?.sla?.deliveryTime,
      costForTwo: info?.costForTwo,
      veg: info?.veg,
      isOpen: info?.availability?.opened || false
    }));

    setRestaurants(formatted);
    setFilteredRestaurants(formatted);
  } catch (err) {
    console.error('Fetch Error:', err);
    setError(err.message || 'Failed to fetch restaurants. Please try again later.');
  } finally {
    setLoading(false);
  }
};

    fetchData();  
  }, [online]);

  const filterTopRated = () => {
    const topRated = restaurants.filter(r => r.rating > 4);
    setFilteredRestaurants(topRated);
    setIsFiltered(true);
  };

  const handleSearch = (searchText) => {
    if (searchText.trim() === "") {
      setFilteredRestaurants(restaurants);
      setIsFiltered(false);
      return;
    }

    const searchedRestaurants = restaurants.filter(restaurant =>
      restaurant.title.toLowerCase().includes(searchText.toLowerCase())
    );

    setFilteredRestaurants(searchedRestaurants);
    setIsFiltered(true);
  };

  const handleReset = () => {
    setFilteredRestaurants(restaurants);
    setIsFiltered(false);
  };

  if (!online || error) {
    return (
      <div className={`error-container ${!online ? 'offline' : ''}`}>
        <h1>{!online ? 'Offline' : 'Error'}</h1>
        <p>{!online ? "You are offline. Please check your internet connection." : error}</p>
        <button
          onClick={() => window.location.reload()}
          disabled={!online}
          className="retry-button"
        >
          {!online ? 'Retry Connection' : 'Retry'}
        </button>
      </div>
    );
  }

  if (loading) return <ShimmerUI />;

  return (
    <>
      <div className='button-container'>
        <ThrottledButton className="filter-button p-4" onClick={filterTopRated}>
          Top Rated Restaurants
        </ThrottledButton>
        <SearchBar
          onSearch={handleSearch}
          onReset={handleReset}
          isFiltered={isFiltered}
        />
        {/* <div className='p-2'>
          <label htmlFor="userName">User Name</label>
          <input
            value={userName}
            onChange={handleInputName}
            type="text"
            className='border-slate-600 p-2 m-2'
          />
        </div> */}
      </div>

      <div className="card-container">
        {/* {console.log(filteredRestaurants)} */}
        {filteredRestaurants.length > 0 ? (
          
          filteredRestaurants.map(restaurant => (
            <Card
              key={restaurant.id}
              restaurantId={restaurant.id}
              imageUrl={restaurant.imageUrl}
              title={restaurant.title}
              description={`${restaurant.description} | ${restaurant.area}`}
              rating={restaurant.rating}
              costForTwo={restaurant.costForTwo}
              veg={restaurant.veg}
              isOpen={restaurant.isOpen}
            />
          ))
        ) : (
          <div className="no-results">
            <p>No restaurants found matching your search.</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Body;
