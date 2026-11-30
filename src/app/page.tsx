import { HeroSlider } from "@/components/sites/chillspa/interactive";
import { About, Benefits, BookingMap, Faq, LatestNews, Pricing, Services, Space, Testimonials } from "@/components/sites/chillspa/home";

export default function Home() {
  return (
    <>
      <HeroSlider />
      <About />
      <Services />
      <Benefits />
      <Space />
      <Pricing />
      <Faq />
      <Testimonials />
      <LatestNews />
      <BookingMap />
    </>
  );
}
