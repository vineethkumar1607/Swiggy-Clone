
import { useState, useEffect } from "react";

const useRestaurantMenu = (restaurantId) => {
  const [restaurantInfo, setRestaurantInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch(`http://localhost:5000/api/menu?restaurantId=${restaurantId}`)


        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();

        if (!data?.data) {
          throw new Error("Invalid API response structure");
        }

        setRestaurantInfo(data.data);
      } catch (err) {
        console.error("Error fetching menu:", err);
        setError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        setIsLoading(false);
      }
    };

    if (restaurantId) fetchMenu();
  }, [restaurantId]);

  return { restaurantInfo, isLoading, error };
};

export default useRestaurantMenu;
