import Skills from "./components/Skills";
import { useRef } from "react";
import Contours from "./components/Contours";
import Header from "./components/Header";
import Projects from "./components/Projects";
import SectionDivider from "./components/SectionDivider";

export default function App() {
  const frameRef = useRef(null);
  return (
    <>
      <Contours frameRef={frameRef} />
      <main className="frame" ref={frameRef}>
        <Header />
        <SectionDivider />
        <Projects />
        <SectionDivider />
        <Skills />
        <footer>
          <Contours />
          <span className="flourish"><img src="/scrollwork.png" alt="" /></span>
          <img src="/sword.png" alt="A silver sword draped in cloth" />
          <span className="flourish"><img src="/scrollwork.png" alt="" /></span>
        </footer>
      </main>
    </>
  );
}
