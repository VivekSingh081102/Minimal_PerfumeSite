import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Collections from '../components/Collections';
import BestSellers from '../components/BestSellers';
import PromoBanner from '../components/PromoBanner';
import QuizCTA from '../components/QuizCTA';
import BrandStory from '../components/BrandStory';
import Testimonials from '../components/Testimonials';

function Home({ showToast }) {
  return (
    <>
      <Hero showToast={showToast} />
      <Marquee />
      <Collections />
      <BestSellers showToast={showToast} />
      <PromoBanner />
      <QuizCTA />
      <BrandStory />
      <Testimonials />
    </>
  );
}

export default Home;
