import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Footer from "./Components/Footer";
import Cart from "./Components/Cart";
import Contact from "./Components/Contact";
import Login from "./Components/Login";
import { AuthProvider, AuthContext } from "./Components/AuthContext";
import { useContext } from "react";

function AppContent() {
  const { isLoggedIn } = useContext(AuthContext);

  if (!isLoggedIn) {
    return <Login />; // Show only Login if not logged in
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/home" element={<Hero />} />
        <Route path="/products" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
