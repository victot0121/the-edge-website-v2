import Nav from "../components/layout/Navbar";
import Hero from "../components/hero/Hero";
import Howitworks from "../components/howitworks/howitworks";
import Footer from "../components/layout/Footer";
import { motion } from "framer-motion";


const AFTER_INTRO = 0.92;

const LandingPage = () => {

  const pop = (delay: number) => ({
    initial: { opacity: 0, y: 14, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    // cast ease to any to satisfy framer-motion's Transition typing for a custom cubic bezier
    transition: { delay, duration: 0.45, ease: ([0.34, 1.56, 0.64, 1] as unknown) as any },
  });


  return (
    <>
      <Nav />
      <section>
        <motion.div {...pop(AFTER_INTRO)}>
          <Hero />
        </motion.div>
        <motion.div {...pop(AFTER_INTRO + 0.1)}>
          <Howitworks />
        </motion.div>
      </section>
      <Footer />
    </>
  );
};

export default LandingPage;
