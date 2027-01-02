import axios from 'axios';
import {Routes,Route} from 'react-router';
import { useState,useEffect } from 'react';
import { HomePage } from './Pages/home/HomePage'
import { CheckoutPage } from './Pages/checkout/CheckoutPage';
import {OrdersPage} from './Pages/orders/OrdersPage';
import { Tracking } from './Pages/tracking/TrackingPage';
import './App.css'

function App() {
  const [cart,setCart]=useState([]);


   const loadCart= async ()=>{
      const response = await axios.get(`/api/cart-items?expand=product`)
      setCart(response.data);
   }

  useEffect(() => {
    loadCart();
      },[]);

  return (
    <Routes>
      <Route path="/" element={<HomePage cart={cart} loadCart={loadCart} />}></Route>
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />}></Route>
      <Route path="orders" element={<OrdersPage cart={cart} />}></Route>
      <Route path="/tracking/:orderId" element={<Tracking cart={cart} />} />
    </Routes>
  )
}

export default App
