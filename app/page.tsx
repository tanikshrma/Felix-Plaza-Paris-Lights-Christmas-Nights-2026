import ChristmasHero from '@/components/ChristmasHero';
import RegistrationCard from '@/components/RegistrationCard';
import FeaturedExperienceCard from '@/components/FeaturedExperienceCard';
import FestiveHighlights from '@/components/FestiveHighlights';
import ExperiencesCarousel from '@/components/ExperiencesCarousel';
import FleaMarketSection from '@/components/FleaMarketSection';
import ClosingSection from '@/components/ClosingSection';
import Footer from '@/components/Footer';
import SnowfallEffect from '@/components/SnowfallEffect';
import BackToTopButton from '@/components/BackToTopButton';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#63080B]">
      {/* Full-Page Christmas Campaign Canvas using optimized deep-red-velvet-texture.webp */}
      <div className="bg-campaign-page relative z-0 flex flex-1 flex-col">
        {/* Global fixed snowfall layer floating over red background areas, behind content cards */}
        <SnowfallEffect />

        {/* 1. Christmas Hero */}
        <div className="relative z-10">
          <ChristmasHero />
        </div>

        {/* Main Content */}
        <main className="relative z-10 flex-1">
          {/* 3–5. Two-Column Registration & Featured Experience + Festive Highlights */}
          <div
            id="register"
            className="mx-auto w-full max-w-[1280px] px-4 pt-7 pb-2 sm:px-6 sm:pt-9 lg:px-8 lg:pt-10"
          >
            <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-2 lg:gap-8">
              {/* Left Column (50%): Registration Card */}
              <div className="flex flex-col">
                <RegistrationCard />
              </div>

              {/* Right Column (50%): Featured Experience + Festive Highlights */}
              <div className="flex flex-col gap-6 lg:gap-7">
                <FeaturedExperienceCard />
                <FestiveHighlights />
              </div>
            </div>
          </div>

          {/* 6. Christmas Experiences 7-Card Horizontal Carousel */}
          <ExperiencesCarousel />

          {/* 7. The Christmas Flea Market Section */}
          <FleaMarketSection />

          {/* 8–9. Closing Christmas Quotation & Venue Location */}
          <ClosingSection />
        </main>
      </div>

      {/* 10. Minimal Deep Burgundy Footer */}
      <div className="relative z-10">
        <Footer />
      </div>

      {/* Floating Circular Back-to-Top Button */}
      <BackToTopButton />
    </div>
  );
}
