import Header from "./components/Header";
import SocialMediaBar from "./components/SocialMediaBar";
import HeroVideo from "./components/HeroVideo";
import EventsCalendar from "./components/EventsCalendar";
import EievTvFeed from "./components/EievTvFeed";
import NewsSection from "./components/NewsSection";
import Footer from "./components/Footer";
import OurPartners from "./components/OurPartners";


function App() {
  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <SocialMediaBar />
      <Header />
      <HeroVideo />
      <EventsCalendar />
      <EievTvFeed />
      <NewsSection />
      <OurPartners />
      <Footer />
    </main>
  );
}

export default App;