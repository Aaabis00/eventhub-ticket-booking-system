import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedEvents from "../components/FeaturedEvents";
import Footer from "../components/Footer";
import HowItWorks from "../components/HowItWorks";
import UpcomingEvents from "../components/UpcomingEvents";
import WhyChoose from "../components/WhyChoose";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <FeaturedEvents />

      <HowItWorks />

      <UpcomingEvents />

      <WhyChoose />

      <Footer />
    </>
  );
}

export default Home;
