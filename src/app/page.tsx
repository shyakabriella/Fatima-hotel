import { stories } from "@/data/stories";
import { hasPublicMedia } from "@/lib/public-media";
import StoriesSection from "@/components/home/StoriesSection";
import LocalExperiences from "@/components/home/LocalExperiences";
import WellnessSection from "@/components/home/WellnessSection";
import EventsSection from "@/components/home/EventsSection";
import DiningSection from "@/components/home/DiningSection";
import SpecialOffers from "@/components/home/SpecialOffers";
import FeaturedRooms from "@/components/home/FeaturedRooms";
import FeaturedExperiences from "@/components/home/FeaturedExperiences";
import HeroSection from "@/components/home/HeroSection";
import BookingBar from "@/components/home/BookingBar";
import IntroductionSection from "@/components/home/IntroductionSection";

export default function HomePage() {
  const availableStoryImages = stories.map((story) => story.image).filter(hasPublicMedia);

  return (
    <>
      <HeroSection />
      <BookingBar />
      <IntroductionSection />
      <FeaturedRooms />
      <FeaturedExperiences />
      <SpecialOffers />
      <DiningSection />
      <EventsSection />
      <WellnessSection />
      <LocalExperiences />
      <StoriesSection availableImages={availableStoryImages} />
    </>
  );
}
