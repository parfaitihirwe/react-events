import Navbar from "./components/navbar";
import "./components/navbar.css";
import Hero from "./components/hero";
import "./components/hero.css";
import CaseStudies from "./components/casestudies";
import "./components/casestudies.css";
import RecentWork from "./components/recentwork";
import "./components/recentwork.css";
import Contact from "./components/contact";
import "./components/contact.css";

export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <CaseStudies />
      <RecentWork />
      <Contact />
    </div>
  );
}