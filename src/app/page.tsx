import IntroOverlay from "@/components/IntroOverlay/IntroOverlay";
import Ticker from "@/components/Ticker/Ticker";
import SiteHeader from "@/components/SiteHeader/SiteHeader";
import UniverseNav from "@/components/UniverseNav/UniverseNav";
import HeroCarousel from "@/components/HeroCarousel/HeroCarousel";
import Feed from "@/components/Feed/Feed";
import Triad from "@/components/Triad/Triad";
import Newsletter from "@/components/Newsletter/Newsletter";
import Edito from "@/components/Edito/Edito";
import VideoChannel from "@/components/VideoChannel/VideoChannel";
import Immersions from "@/components/Immersions/Immersions";
import WeekCalendar from "@/components/WeekCalendar/WeekCalendar";
import ShareStory from "@/components/ShareStory/ShareStory";
import Voix from "@/components/Voix/Voix";
import Team from "@/components/Team/Team";
import Recos from "@/components/Recos/Recos";
import Shop from "@/components/Shop/Shop";
import Marquee from "@/components/Marquee/Marquee";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <IntroOverlay />
      <a href="#main" className="skip-to-content">
        Aller au contenu
      </a>
      <Ticker />
      <SiteHeader />
      <UniverseNav />
      <main id="main" role="main">
        <div className="container">
          <HeroCarousel />
          <Feed />
          <Triad />
          <Newsletter />
          <Edito />
          <VideoChannel />
          <Immersions />
          <WeekCalendar />
          <ShareStory />
          <Voix />
          <Team />
          <Recos />
          <Shop />
          <Marquee />
        </div>
      </main>
      <Footer />
    </>
  );
}
