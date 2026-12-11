import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/ContactUS";
import Blog from "./pages/Blog";
import StudentInfo from "./pages/StudentInfo";
function App() {
  return (
    <>
      <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/student-info" element={<StudentInfo />} />
        </Routes>
       </main>
      
       
      <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
