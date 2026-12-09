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
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10 xl:gap-12">
              {/* Left Column on Desktop (first on Mobile): Reserve Your Place Form */}
              <div className="order-1 flex flex-col lg:order-1 lg:col-span-6">
                <RegistrationCard />
              </div>

              {/* Right Column on Desktop (sticky): Featured Experience + Festive Highlights */}
              <div className="order-2 lg:order-2 lg:col-span-6">
                <div className="flex flex-col gap-6 lg:sticky lg:top-8 lg:gap-7">
                  <FeaturedExperienceCard />
                  <FestiveHighlights />
                </div>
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
