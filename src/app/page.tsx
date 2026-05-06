"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumSmall"
        sizing="largeSmall"
        background="blurBottom"
        cardStyle="glass-depth"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Solutions",
          id: "#products",
        },
        {
          name: "Metrics",
          id: "#metrics",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="NexusAI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "gradient-bars",
      }}
      logoText="NexusAI"
      description="Unlock the next generation of artificial intelligence. Empowering enterprises with predictive analytics and adaptive machine learning solutions built for tomorrow."
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
        {
          text: "Explore Features",
          href: "#features",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-render-abstract-futuristic-with-low-poly-design-with-connecting-lines-dots_1048-12728.jpg"
      imageAlt="ai dashboard technology interface dark"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Adaptive Neural Networks",
          description: "Self-optimizing models that learn from your unique data patterns in real-time.",
          tag: "Core",
          imageSrc: "http://img.b2bpic.net/free-photo/global-communication-phone-wallpaper-business-network-design_53876-160272.jpg",
          imageAlt: "machine learning nodes data connection",
        },
        {
          id: "f2",
          title: "Predictive Intelligence",
          description: "Anticipate market shifts with high-precision forecasting powered by deep learning.",
          tag: "Insight",
          imageSrc: "http://img.b2bpic.net/free-photo/technology-polygonal-blue-background-abstract-low-poly-connected-with-dots-lines_90220-494.jpg",
          imageAlt: "artificial intelligence brain concept",
        },
        {
          id: "f3",
          title: "Intelligent Automation",
          description: "Streamline complex operations with autonomous systems that manage routine processes.",
          tag: "Workflow",
          imageSrc: "http://img.b2bpic.net/free-photo/robotic-arm-interacting-with-logistics-data-interface_23-2152005499.jpg",
          imageAlt: "automation interface modern tech",
        },
      ]}
      title="Engineered for Growth"
      description="Our platform integrates seamlessly into your infrastructure, driving intelligent automation across every workflow."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Nexus",
          name: "Enterprise Data Hub",
          price: "Custom",
          rating: 5,
          reviewCount: "120+",
          imageSrc: "http://img.b2bpic.net/free-photo/business-graphs-figures-laptop-left-open-desk-empty-office_482257-84546.jpg",
          imageAlt: "business analytics software dashboard",
        },
        {
          id: "p2",
          brand: "Nexus",
          name: "Predictive Suite",
          price: "Custom",
          rating: 5,
          reviewCount: "85+",
          imageSrc: "http://img.b2bpic.net/free-photo/representation-user-experience-interface-design_23-2150169842.jpg",
          imageAlt: "predictive ai dashboard model",
        },
        {
          id: "p3",
          brand: "Nexus",
          name: "Voice Dynamics NLP",
          price: "Custom",
          rating: 5,
          reviewCount: "92+",
          imageSrc: "http://img.b2bpic.net/free-photo/voice-assistant-technology-with-scientist-holding-transparent-tablet-digital-remix_53876-124690.jpg",
          imageAlt: "ai voice processing visualization",
        },
        {
          id: "p4",
          brand: "Nexus",
          name: "Strategy Engine",
          price: "Custom",
          rating: 5,
          reviewCount: "78+",
          imageSrc: "http://img.b2bpic.net/free-photo/multicultural-team-women-leaders-hold-online-conference-call_482257-123708.jpg",
          imageAlt: "business analytics software dashboard",
        },
        {
          id: "p5",
          brand: "Nexus",
          name: "Market Forecast Pro",
          price: "Custom",
          rating: 5,
          reviewCount: "64+",
          imageSrc: "http://img.b2bpic.net/free-vector/futuristic-infographics-template-theme_23-2148447379.jpg",
          imageAlt: "predictive ai dashboard model",
        },
        {
          id: "p6",
          brand: "Nexus",
          name: "Workflow Automator",
          price: "Custom",
          rating: 5,
          reviewCount: "150+",
          imageSrc: "http://img.b2bpic.net/free-photo/army-soldier-reviews-targets-satellite-world-map-ensure-global-protection_482257-91236.jpg",
          imageAlt: "ai voice processing visualization",
        },
      ]}
      title="Core AI Solutions"
      description="Powerful tools designed to scale your enterprise productivity and analytical prowess."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Quantifiable Innovation"
      tag="Performance"
      metrics={[
        {
          id: "m1",
          value: "99.8%",
          description: "Model Prediction Accuracy",
        },
        {
          id: "m2",
          value: "24/7",
          description: "Continuous Learning Engine",
        },
        {
          id: "m3",
          value: "400ms",
          description: "Average Query Response",
        },
        {
          id: "m4",
          value: "50x",
          description: "Workflow Speed Increase",
        },
      ]}
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Chen",
          handle: "CEO, TechCorp",
          testimonial: "NexusAI transformed our operations. Their predictive analytics are unmatched in the current market.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-confident-adult-business-leader_1262-4819.jpg",
          imageAlt: "portrait professional tech leader",
        },
        {
          id: "2",
          name: "Marcus Thorne",
          handle: "CTO, InnovateLab",
          testimonial: "The adaptive learning engine is nothing short of revolutionary. A true partner in innovation.",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-using-smartphone-while-making-notes_23-2147876625.jpg",
          imageAlt: "female researcher studio portrait",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          handle: "VP Strategy, GrowthCo",
          testimonial: "Seamless integration and immediate impact. NexusAI has redefined how we process data.",
          imageSrc: "http://img.b2bpic.net/free-photo/college-student-captivated-by-literature-assignment-academic-library_482257-126279.jpg",
          imageAlt: "software engineer portrait dark",
        },
        {
          id: "4",
          name: "David Kim",
          handle: "Lead Architect, StartupXYZ",
          testimonial: "Best-in-class neural processing. We've seen a 50x boost in automated workflows since deployment.",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-isolated-dark-background_613910-17885.jpg",
          imageAlt: "corporate leader studio headshot",
        },
        {
          id: "5",
          name: "Jessica Low",
          handle: "Director, FutureLabs",
          testimonial: "NexusAI's NLP solution is the most sophisticated and intuitive system we have implemented.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-hispanic-woman-smiling-confident-drawing-notebook-art-studio_839833-12141.jpg",
          imageAlt: "product designer studio portrait",
        },
      ]}
      title="Trusted by Visionaries"
      description="See why industry leaders choose NexusAI to power their digital transformation."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Is NexusAI compatible with legacy systems?",
          content: "Yes, our API and integration layer are built to communicate seamlessly with existing enterprise software.",
        },
        {
          id: "q2",
          title: "How does data security work?",
          content: "We employ military-grade encryption and isolated model training to ensure your data stays private and compliant.",
        },
        {
          id: "q3",
          title: "How long to see results?",
          content: "Most clients report significant improvements in processing and accuracy within the first 30 days of implementation.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-plexus-background-with-low-poly_1048-12443.jpg"
      imageAlt="ai knowledge processing holographic"
      title="Frequently Asked Questions"
      description="Have questions about our AI platform? Find answers to commonly asked queries below."
      faqsAnimation="blur-reveal"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Partner with NexusAI"
      description="Ready to scale your intelligence infrastructure? Connect with our team to start your journey."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Full Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Business Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your AI project requirements...",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/server-cabinets-preserving-critical-datasets-required-artificial-intelligence_482257-124539.jpg"
      imageAlt="server room futuristic ambient"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="NexusAI"
      columns={[
        {
          title: "Products",
          items: [
            {
              label: "Enterprise Hub",
              href: "#products",
            },
            {
              label: "Predictive Suite",
              href: "#products",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "Our Story",
              href: "#",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 NexusAI. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
