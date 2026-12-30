import Navbar from "./component/Navbar";
import Header from "./component/header";
import About from "./component/About";
import Skill from "./component/Skill";
import Work from "./component/work";
import Contact from "./component/Contact";
import Footer from "./component/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        <Header />
      </main>
      <About />
      <Skill />
      <Work />
      <Contact />
      <Footer />
    </>
  );
}
