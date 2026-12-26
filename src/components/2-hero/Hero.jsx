import Lottie from "lottie-react";
import "./hero.css";
import devAnimation from "../../animation/dev.json";
import { useRef } from "react";
import { motion } from "framer-motion";

const Hero = () => {
  const lottieRef = useRef();

  return (
    <section className="hero flex" id="about">
      <div className="left-section">
        <div className="parent-avatar flex">
          <motion.img
            initial={{ transform: "scale(0)" }}
            animate={{ transform: "scale(1.1)" }}
            transition={{ damping: 6, type: "spring", stiffness: 100 }}
            src="./me2.jpg"
            className="avatar"
            alt="Portrait of Muntadher Attar"
          />
          <div className="icon-verified"></div>
        </div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="title"
        >
          Muntadher Attar
        </motion.h1>

        <p className="role-line">
          IT Support <span aria-hidden="true">·</span> Systems <span aria-hidden="true">·</span> Software Development
        </p>

        <p className="sub-title">
          My interests sit at the intersection of IT support and software
          development. I enjoy troubleshooting technical issues, understanding
          how computer systems work, and building useful web applications.
          Through hands-on projects, I have worked with technologies such as
          JavaScript, React, Next.js, PHP, and Laravel. I am especially
          interested in reliable IT systems, practical problem-solving, and
          building tools that make everyday work easier. Explore my projects
          to see how I turn ideas into practical digital solutions.
        </p>

        <div className="all-icons flex">
          <a
            className="icon icon-instagram"
            href="https://www.instagram.com/mp.code7/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          ></a>
          <a
            className="icon icon-github"
            href="https://github.com/muntazar77"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          ></a>
          <a
            className="icon icon-linkedin"
            href="https://www.linkedin.com/in/muntadher-attar-b101661a5/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          ></a>
        </div>
      </div>

      <div className="right-section animation">
        <Lottie
          lottieRef={lottieRef}
          onLoadedImages={() => {
            lottieRef.current?.setSpeed(0.5);
          }}
          animationData={devAnimation}
        />
      </div>
    </section>
  );
};

export default Hero;
