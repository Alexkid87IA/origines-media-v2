import IntroOverlay from "@/components/IntroOverlay/IntroOverlay";
import Ticker from "@/components/Ticker/Ticker";
import SiteHeader from "@/components/SiteHeader/SiteHeader";
import HeroCarousel from "@/components/HeroCarousel/HeroCarousel";
import { Interlude1, Interlude2, Interlude3, Interlude4 } from "@/components/Interludes/Interludes";
import Spotlight from "@/components/Spotlight/Spotlight";
import Feed from "@/components/Feed/Feed";
import Triad from "@/components/Triad/Triad";
import VideoChannel from "@/components/VideoChannel/VideoChannel";
import Immersions from "@/components/Immersions/Immersions";
import Voix from "@/components/Voix/Voix";
import Recos from "@/components/Recos/Recos";
import Shop from "@/components/Shop/Shop";
import Marquee from "@/components/Marquee/Marquee";
import Footer from "@/components/Footer/Footer";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";

export default function Home() {
  return (
    <>
      <IntroOverlay />
      <a href="#main" className="skip-to-content">
        Aller au contenu
      </a>
      <Ticker />
      <SiteHeader />
      <main id="main" role="main">
        <div className="container">
          <HeroCarousel />
          <Interlude1 />
          <Spotlight />
          <Feed />
          <Triad />
          <Interlude2 />
          <VideoChannel />
          <Immersions />
          <Interlude3 />
          <Voix />
          <Interlude4 />
          <Recos />
          <Shop />
          <Marquee />
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
