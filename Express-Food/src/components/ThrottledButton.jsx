import { useRef } from 'react';

function throttle(func, delay) {
  let lastCall = 0;
  return function (...args) {
    const now = new Date().getTime();
    if (now - lastCall < delay) {
      return;
    }
    lastCall = now;
    return func(...args);
  };
}

const ThrottledButton = ({ onClick, delay = 300, children, ...rest }) => {
  const throttled = useRef(throttle(onClick, delay));

  return (
    <button
      onClick={(e) => {
        throttled.current(e);
      }}
      {...rest}
    >
      {children}
    </button>
  );
};

export default ThrottledButton;
