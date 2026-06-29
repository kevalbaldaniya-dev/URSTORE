import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './Navbar';
import MainUI from './MainUI';
import Register from './Register';
import { Routes, Route } from "react-router-dom"
import Product from './Product';
import LoginForm from './LoginForm';
import Cart from './Cart';
import Favourite from './Favourite';

function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/product/:no" element={<Product/>} />
        <Route path="/" element={<MainUI/>} />
        <Route path="/Register" element={<Register/>} />
        <Route path="/LoginForm" element={<LoginForm/>} />
        <Route path="/Cart" element={<Cart/>} />
        <Route path="/favourite" element={<Favourite />} />
      </Routes>
    </>
  );
}

export default App;
