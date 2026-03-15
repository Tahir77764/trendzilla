import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import NewArrivals from "./pages/NewArrivals";
import Trending from "./pages/Trending";
import Collections from "./pages/Collections";
import About from "./pages/About";
import Login from "./pages/Login";
import Shop from "./pages/Shop";
import MensCollection from "./pages/MensCollection";
import WomensCollection from "./pages/WomensCollection";
import KidsCollection from "./pages/KidsCollection";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="bg-zinc-950 min-h-screen text-white selection:bg-brand selection:text-black">
        <Navbar />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new-arrivals" element={<NewArrivals />} />
            <Route path="/trending" element={<Trending />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/collections/mens" element={<MensCollection />} />
            <Route path="/collections/womens" element={<WomensCollection />} />
            <Route path="/collections/kids" element={<KidsCollection />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;