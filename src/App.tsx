import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Routes, Route } from "react-router-dom";
import NavBar from "./containers/navBar";
import NotFound from "./pages/notFound";
import Contact from "./pages/contact";
import About from "./pages/about";
import Header from "./containers/header";
import Robots from "./pages/robot";
import RobotView from "./pages/robotOverView";
import Testimonial from "./pages/testimonials";
import Blog from "./pages/blog";
import Post from "./components/post";
import PrivacyPolicy from "./pages/privacyPolicy";
import TsAndCs from "./pages/tsandCs";
import Faq from "./pages/faq";
import Footer from "./containers/footer";
import { NavContext } from "./utils/context/navBar";
//
function App() {
  const [isNavOpen, setIsNavOpen] = useState<boolean>(false);

  const toggleNavBar = (): void => {
    setIsNavOpen(!isNavOpen);
    window.scrollTo(0, 0);
  };
  return (
    <div className="App bg-primary/20 font-tech">
      <NavContext.Provider value={{ isNavOpen, toggleNavBar }}>
        <NavBar />
        <ToastContainer />
        <Routes>
          <Route path="/" element={<Header />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/robots" element={<Robots />} />
          <Route path="/testimonials" element={<Testimonial />} />
          <Route path="/ts&Cs" element={<TsAndCs />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/faqs" element={<Faq />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:blogPostId" element={<Post />} />
          <Route path="/view-robot/:robotId" element={<RobotView />} />
          <Route path="/*" element={<NotFound />} />
        </Routes>

        <Footer />
      </NavContext.Provider>
    </div>
  );
}

export default App;
