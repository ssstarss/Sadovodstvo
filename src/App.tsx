import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';

import Header from './components/Header/header';
import Canvas from './components/Canvas/canvas';
import News from './components/News/news';
import Documents from './components/Documents/documents';
import Payment from './components/Payment/payment';
import Map from './components/Map/map';
import Contacts from './components/Contacts/contacts';
import Footer from './components/Footer/footer';
import Gas from './components/Gas/gas';

function App() {
  return (
    <>
      <Canvas></Canvas>

      <BrowserRouter>
        <Header></Header>
        <News></News>
        <Gas />
        <Documents></Documents>
        <Map></Map>
        <Payment></Payment>
        <Contacts></Contacts>
      </BrowserRouter>
      <Footer />
    </>
  );
}

export default App;
