import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <div className="bg-black text-white font-sans">
        <Navbar />
        <Home />
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;