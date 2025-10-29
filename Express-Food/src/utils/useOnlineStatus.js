import {useState,useEffect} from 'react'

const useOnlineStatus = () => {
    const [onlineStatus, setOnlineStatus] = useState(() => {
      // More reliable initial state
      return typeof navigator !== 'undefined' ? navigator.onLine : true;
    });
  
    useEffect(() => {
      const updateStatus = () => {
        setOnlineStatus(navigator.onLine);
      };
  
      // Add both event listeners
      window.addEventListener('online', updateStatus);
      window.addEventListener('offline', updateStatus);
  
      return () => {
        window.removeEventListener('online', updateStatus);
        window.removeEventListener('offline', updateStatus);
      };
    }, []);
  
    return onlineStatus;
  };

  export default useOnlineStatus;