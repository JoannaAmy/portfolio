import About from "../component/about";
import Footer from "../component/footer";
import Header from "../component/header";
import Intro from "../component/intro";
import Projects from "../component/projects";
import Contact from "../component/contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-indigo-50 text-gray-800">
      <Header />
      <Intro />
      <div id="about">
        <About />
      </div>

      <div id="projects">
        <Projects />
      </div>

      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </div>
  );
}
