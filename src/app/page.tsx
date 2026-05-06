"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Zap, Target, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSmall"
        background="blurBottom"
        cardStyle="glass-elevated"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleFullscreen
            navItems={[
              { name: "Features", id: "#features" },
              { name: "Products", id: "#products" },
              { name: "Testimonials", id: "#testimonials" },
              { name: "Contact", id: "#contact" },
            ]}
            brandName="SonicWave"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroBillboardCarousel
            background={{ variant: "sparkles-gradient" }}
            title="SonicWave Elite Earbuds"
            description="Experience the pinnacle of audio engineering. Crystal clear sound, adaptive noise cancellation, and all-day comfort in every note."
            buttons={[{ text: "Shop Collection", href: "#products" }]}
            mediaItems={[{ imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DLpgx5paaLPP2HYTrAXqjr4UEt/uploaded-1778071691039-y41d3yta.png?_wi=1", imageAlt: "SonicWave Elite Earbuds" }]}
          />
        </div>

        <div id="features" data-section="features">
          <FeatureHoverPattern
            animationType="blur-reveal"
            textboxLayout="split"
            useInvertedBackground={false}
            title="Designed for Perfection"
            description="Next-generation hardware delivering an unmatched listening experience."
            features={[
              { icon: Zap, title: "Active Noise Cancellation", description: "Block out the world with advanced ANC that adapts to your environment." },
              { icon: Target, title: "Precision Drivers", description: "Custom 10mm drivers tuned for studio-quality highs and rich, deep lows." },
              { icon: ShieldCheck, title: "IPX7 Water Resistance", description: "Built to endure your most intense workouts in any weather condition." },
            ]}
          />
        </div>

        <div id="products" data-section="products">
          <ProductCardFour
            gridVariant="one-large-left-three-stacked-right"
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={true}
            title="Choose Your Sound"
            description="Explore our flagship lineup built for audiophiles and active lifestyles alike."
            products={[
              { id: "p1", name: "Elite Pro", price: "$299", variant: "Matte Black", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DLpgx5paaLPP2HYTrAXqjr4UEt/uploaded-1778071691039-y41d3yta.png?_wi=2" },
              { id: "p2", name: "Sport Edition", price: "$199", variant: "Electric Blue", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DLpgx5paaLPP2HYTrAXqjr4UEt/uploaded-1778071691039-y41d3yta.png?_wi=3" },
              { id: "p3", name: "Classic", price: "$149", variant: "Frost White", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DLpgx5paaLPP2HYTrAXqjr4UEt/uploaded-1778071691039-y41d3yta.png?_wi=4" },
            ]}
          />
        </div>

        <div id="metrics" data-section="metrics">
          <MetricCardEleven
            animationType="blur-reveal"
            textboxLayout="split"
            useInvertedBackground={false}
            title="Proven Quality"
            description="Performance metrics that define the SonicWave standard."
            metrics={[
              { id: "m1", value: "48h", title: "Battery Life", description: "Total playback time with charging case.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DLpgx5paaLPP2HYTrAXqjr4UEt/uploaded-1778071691039-y41d3yta.png?_wi=5" },
              { id: "m2", value: "30dB", title: "Noise Reduction", description: "Advanced ANC performance level.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DLpgx5paaLPP2HYTrAXqjr4UEt/uploaded-1778071691039-y41d3yta.png?_wi=6" },
            ]}
          />
        </div>

        <div id="testimonials" data-section="testimonials">
          <TestimonialCardThirteen
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={true}
            showRating={true}
            title="Loved by Users"
            description="What our community has to say about SonicWave."
            testimonials={[
              { id: "t1", name: "Alex R.", handle: "@audio_enthusiast", testimonial: "The clarity of these earbuds is unlike anything I've tried in this price range.", rating: 5, imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DLpgx5paaLPP2HYTrAXqjr4UEt/uploaded-1778071691039-y41d3yta.png?_wi=7" },
            ]}
          />
        </div>

        <div id="faq" data-section="faq">
          <FaqBase
            textboxLayout="split"
            useInvertedBackground={false}
            faqsAnimation="slide-up"
            title="Need Help?"
            description="Find answers to frequently asked questions about SonicWave products."
            faqs={[
              { id: "q1", title: "Are these compatible with all phones?", content: "Yes, SonicWave earbuds work seamlessly with iOS, Android, and Bluetooth-enabled devices." },
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactSplit
            tag="Get Updates"
            title="Join the SonicWave Club"
            description="Get exclusive early access to product launches and special offers."
            background={{ variant: "gradient-bars" }}
            useInvertedBackground={true}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoEmphasis
            logoText="SonicWave"
            columns={[
              { items: [{ label: "Shop", href: "#products" }, { label: "Support", href: "#faq" }] },
              { items: [{ label: "About Us" }, { label: "Careers" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
