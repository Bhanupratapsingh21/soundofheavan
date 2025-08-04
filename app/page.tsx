import { HeroSection } from "@/components/layout/sections/hero";
import { ContactSection } from "@/components/layout/sections/contact";
import { FooterSection } from "@/components/layout/sections/footer";

export const metadata = {
  title: "Sound of Heaven - Heavenly Music Ministry",
  description: "Experience divine worship through our musical ministry",
  openGraph: {
    type: "website",
    url: "https://soundofheaven.com",
    title: "Sound of Heaven - Heavenly Music Ministry",
    description: "Experience divine worship through our musical ministry",
    images: [
      {
        url: "https://res.cloudinary.com/your-cloud-name/image/upload/v1/sound-of-heaven-og.jpg",
        width: 1200,
        height: 630,
        alt: "Sound of Heaven Worship Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@sound_of_heaven_1297",
    title: "Sound of Heaven - Heavenly Music Ministry",
    description: "Experience divine worship through our musical ministry",
    images: [
      "https://res.cloudinary.com/your-cloud-name/image/upload/v1/sound-of-heaven-og.jpg",
    ],
  },
};

export default function Home() {
  return (
    <>
      <section className="min-h-screen text-black dark:text-white flex flex-col items-center justify-center bg-gradient-to-b from-navy-900 to-purple-900  p-8 text-center">
        <h1 className="text-4xl  md:text-6xl font-bold mb-6">Sound of Heaven</h1>
        <p className="text-xl mb-8 max-w-2xl">
          Our new website is coming soon. Follow us on Instagram for updates.
        </p>
        <a
          href="https://www.instagram.com/sound_of_heaven_1297/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-black dark:text-white font-bold py-3 px-6 rounded-full transition-all duration-300 flex items-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className='mr-2'
          >
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
          Follow on Instagram
        </a>
      </section>
    </>
  );
}

/*
import { BenefitsSection } from "@/components/layout/sections/benefits";
import { CommunitySection } from "@/components/layout/sections/community";
import { ContactSection } from "@/components/layout/sections/contact";
import { FAQSection } from "@/components/layout/sections/faq";
import { FeaturesSection } from "@/components/layout/sections/features";
import { FooterSection } from "@/components/layout/sections/footer";
import { HeroSection } from "@/components/layout/sections/hero";
import { PricingSection } from "@/components/layout/sections/pricing";
import { ServicesSection } from "@/components/layout/sections/services";
import { SponsorsSection } from "@/components/layout/sections/sponsors";
import { TeamSection } from "@/components/layout/sections/team";
import { TestimonialSection } from "@/components/layout/sections/testimonial";

export const metadata = {
  title: "Shadcn - Landing template",
  description: "Free Shadcn landing page for developers",
  openGraph: {
    type: "website",
    url: "https://github.com/nobruf/shadcn-landing-page.git",
    title: "Shadcn - Landing template",
    description: "Free Shadcn landing page for developers",
    images: [
      {
        url: "https://res.cloudinary.com/dbzv9xfjp/image/upload/v1723499276/og-images/shadcn-vue.jpg",
        width: 1200,
        height: 630,
        alt: "Shadcn - Landing template",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "https://github.com/nobruf/shadcn-landing-page.git",
    title: "Shadcn - Landing template",
    description: "Free Shadcn landing page for developers",
    images: [
      "https://res.cloudinary.com/dbzv9xfjp/image/upload/v1723499276/og-images/shadcn-vue.jpg",
    ],
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <SponsorsSection />
      <BenefitsSection />
      <FeaturesSection />
      <ServicesSection />
      <TestimonialSection />
      <TeamSection />
      <CommunitySection />
      <PricingSection />
      <ContactSection />
      <FAQSection />
      <FooterSection />
    </>
  );
}


*/