import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import "./App.css";
import Menu from "./Components/Menu";
import FullMenu from "./Components/FullMenu";
import Footer from "./Components/Footer";
import ProductbyId from "./Components/ProductbyId";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/FullMenu" element={<FullMenu />} />
          <Route path="/product/:id" element={<ProductbyId />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
