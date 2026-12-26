import { useEffect, useState } from "react";
import "./header.css";

const Header = () => {
  const [showModal, setshowModal] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem("currentMode") ?? "dark"
  );

  useEffect(() => {
    if (theme === "light") {
      document.body.classList.remove("dark");
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
      document.body.classList.add("dark");
    }
  }, [theme]);

  return (
    <header className="flex">
      <button
        onClick={() => {
          setshowModal(true);
        }}
        className="menu icon-menu flex"
        aria-label="Open menu"
      >
        {" "}
      </button>
      <div />

      <nav>
        <ul className="flex">
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#mySkills">My Skills</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      <div className="flex">
        <button
          onClick={() => {
            localStorage.setItem(
              "currentMode",
              theme === "dark" ? "light" : "dark"
            );
            setTheme(localStorage.getItem("currentMode"));
          }}
          className="mode flex"
          aria-label="Toggle color theme"
        >
          {theme === "dark" ? (
            <span className="icon-moon-o"> </span>
          ) : (
            <span className="icon-sun"> </span>
          )}
        </button>

        {/*
        <div className="dropdown">
          <button className="dropbtn downlod-btn">Download my CV</button>
          <div className="dropdown-content">
            <ul>
              <li>
                <a href="cv/Muntadher-en.pdf" download="Muntadher-en.pdf">
                  English
                </a>
              </li>
              <li>
                <a href="cv/Muntadher-german.pdf" download="Muntadher-german.pdf">
                  German (Deutsch)
                </a>
              </li>
            </ul>
          </div>
        </div>
        */}
      </div>

      {showModal && (
        <div className="fixed">
          <ul className="modal">
            <li>
              <button
                className="icon-close"
                onClick={() => {
                  setshowModal(false);
                }}
                aria-label="Close menu"
              />
            </li>
            <li>
              <a href="#about" onClick={() => setshowModal(false)}>
                About
              </a>
            </li>
            <li>
              <a href="#projects" onClick={() => setshowModal(false)}>
                Projects
              </a>
            </li>
            <li>
              <a href="#mySkills" onClick={() => setshowModal(false)}>
                My Skills
              </a>
            </li>
            <li>
              <a href="#contact" onClick={() => setshowModal(false)}>
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
