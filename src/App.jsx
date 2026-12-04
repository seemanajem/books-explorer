import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import BookDetails from "./pages/BookDetails.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import './App.css'

function App() {
  


  return (
    <>
    
   {/* <Home/> */}
  

  <Router>



  
   <Navbar />
 <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/books" element={<Books />} />
            <Route path="/books/:id" element={<BookDetails/>} />
            


    </Routes>
 <Footer />

 </Router>
    </>
  )
}

export default App
