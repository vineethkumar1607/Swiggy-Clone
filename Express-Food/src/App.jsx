// App.js

import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import './App.css';

import { Provider } from "react-redux";
import { appStore } from "./redux/appStore"
// import Body from './components/Body';

function App() {

  return (

    <>
      <Provider store={appStore}>
        <Header />
        <main>
          <Outlet />
        </main>
      </Provider>

    </>
  );
}

export default App;