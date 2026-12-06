import Hero from "./components/Hero";
import Work from "./components/Work";
import Research from "./components/Research";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <Work />
        <Research />
        <Experience />
        <Skills />
      </main>
      <Footer />
    </>
  );
}
