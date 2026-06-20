import Hero from '../components/Hero/Hero';
import Categories from '../components/Categories/Categories';
import FeaturedGames from '../components/FeaturedGames/FeaturedGames';

export default function Home() {
  return (
    <div>
      <Hero />
      <Categories />
      <FeaturedGames />
    </div>
  );
}
