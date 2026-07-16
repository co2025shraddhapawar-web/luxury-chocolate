import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedCollections from "../components/FeaturedCollections";
import WhyChooseUs from "../components/WhyChooseUs";
import GiftBoxes from "../components/GiftBoxes";
import BestSellers from "../components/BestSellers";
import ChocolateProcess from "../components/ChocolateProcess";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";


function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedCollections />
      <GiftBoxes />
      <BestSellers />
       <WhyChooseUs />
      <ChocolateProcess />
      <Stats />
      <Testimonials />
      <FAQ />
      <Newsletter />
      <Footer />
    </>
  );
}

export default Home;