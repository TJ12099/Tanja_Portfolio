import { Route, Routes, useLocation } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import Home from "./pages/Home.jsx";
import CaseStudy from "./pages/CaseStudy.jsx";

export default function App() {
  const location = useLocation();
  const hideChromeToggle =
    /\/work\/(nexus|karin-bronkhorst|elmas|riakona-electrical)/.test(
      location.pathname,
    );

  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("content")?.focus();
        }}
      >
        Skip to content
      </a>
      <Nav />
      {!hideChromeToggle ? <ThemeToggle /> : null}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:id" element={<CaseStudy />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}
