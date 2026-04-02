"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { CheckCircle, Clock, Leaf, MapPin, ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeMediumTitles"
        background="blurBottom"
        cardStyle="solid"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Mow Daddy"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "gradient-bars",
      }}
      title="Excellence in Every Blade."
      description="Mow Daddy provides premium, professional lawn care services to the Brighton area, ensuring your property looks its absolute best throughout every season."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/pretty-attractive-young-mixed-race-model-with-large-afro-wearing-navy-jacket-her-naked-body-shorts_633478-1216.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handsome-man-making-ok-sign_1368-6336.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-cute-female-posing-indoor_344912-969.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/enthusiastic-city-girl-shows-thumbs-up-approval-looking-upbeat-say-yes-approves-agrees-stands_1258-193004.jpg",
          alt: "Customer",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-happy-mother-home_23-2148321636.jpg",
          alt: "Customer",
        },
      ]}
      avatarText="Trusted by 500+ Local Homeowners"
      buttons={[
        {
          text: "Book Your Service",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Licensed & Insured",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Eco-Friendly",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "Punctual Service",
          icon: Clock,
        },
        {
          type: "text-icon",
          text: "Quality Guaranteed",
          icon: CheckCircle,
        },
        {
          type: "text-icon",
          text: "Local Experts",
          icon: MapPin,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Local Expertise, Professional Care"
      description={[
        "Founded in the heart of Brighton, Mow Daddy is committed to high-end lawn maintenance and customer satisfaction.",
        "We treat every lawn as if it were our own, delivering exceptional quality and reliability consistently.",
      ]}
      buttons={[
        {
          text: "Our Story",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Comprehensive Lawn Maintenance"
      description="We offer a full suite of services designed to keep your outdoor spaces vibrant, healthy, and pristine year-round."
      accordionItems={[
        {
          id: "1",
          title: "Precision Mowing",
          content: "Professional-grade mowing services for perfectly manicured lawns.",
        },
        {
          id: "2",
          title: "Tree & Shrub Care",
          content: "Careful trimming and pruning to maintain shape and vitality.",
        },
        {
          id: "3",
          title: "Seasonal Cleanup",
          content: "Comprehensive snow removal and seasonal yard clearing.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/full-shot-young-man-driving-lawn-mower_23-2149382199.jpg?_wi=1"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split-description"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Jason Sielaff",
          date: "5 years ago",
          title: "Client",
          quote: "Excellent lawn care service and very accommodating of special requests. Dan is great to work with.",
          tag: "5 stars",
          avatarSrc: "http://img.b2bpic.net/free-photo/pretty-attractive-young-mixed-race-model-with-large-afro-wearing-navy-jacket-her-naked-body-shorts_633478-1216.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/female-gardener-s-hand-cutting-plant-with-secateurs_23-2148165259.jpg",
          imageAlt: "pristine luxury lawn garden",
        },
        {
          id: "2",
          name: "Clark Bradley",
          date: "3 years ago",
          title: "Client",
          quote: "Their service is exceptional. Dan & his team are great. They provide consistent service and are fair.",
          tag: "5 stars",
          avatarSrc: "http://img.b2bpic.net/free-photo/handsome-man-making-ok-sign_1368-6336.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/focused-male-florist-standing-rows-with-potted-plants-cutting-bush-greenhouse-man-working-garden-growing-plants-pots-gardening-job-concept_74855-12788.jpg",
          imageAlt: "lawn care service professional team",
        },
        {
          id: "3",
          name: "Kathy Legatski",
          date: "4 years ago",
          title: "Client",
          quote: "Dan always goes the extra mile. He is just a really nice guy!! Highly recommended for snow removal too.",
          tag: "5 stars",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-cute-female-posing-indoor_344912-969.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-young-man-driving-lawn-mower_23-2149382199.jpg?_wi=2",
          imageAlt: "lawn mowing precision cut",
        },
        {
          id: "4",
          name: "Anonymous Client",
          date: "2 years ago",
          title: "Client",
          quote: "Consistent and high quality results every single time they visit.",
          tag: "5 stars",
          avatarSrc: "http://img.b2bpic.net/free-photo/enthusiastic-city-girl-shows-thumbs-up-approval-looking-upbeat-say-yes-approves-agrees-stands_1258-193004.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/details-gothicstyle-fence-overgrown-with-evergreen-bushes-idea-background-screen-travel-time-holidays-popular-places-dodecanese-archipelago-greece_166373-3790.jpg",
          imageAlt: "shrub pruning landscaping design",
        },
        {
          id: "5",
          name: "Local Homeowner",
          date: "1 year ago",
          title: "Client",
          quote: "Truly professional team, very punctual and reliable.",
          tag: "5 stars",
          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-happy-mother-home_23-2148321636.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/snow-scene-hotel_1150-10863.jpg",
          imageAlt: "lawn care snow removal service",
        },
      ]}
      title="What Our Clients Say"
      description="We are proud to maintain a 4.9-star rating based on consistent, professional service across our local community."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Do you offer snow removal?",
          content: "Yes, we provide seasonal snow removal services for Brighton homeowners.",
        },
        {
          id: "2",
          title: "What areas do you serve?",
          content: "We primarily serve the Brighton, MI and surrounding river valley areas.",
        },
        {
          id: "3",
          title: "How can I request a quote?",
          content: "Please fill out our contact form or call us at (734) 323-2814 for a quick quote.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about our local lawn care services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Let's Get Started"
      title="Ready for a perfect lawn?"
      description="Send us your details and we'll reach out to discuss your lawn maintenance needs."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Contact",
          items: [
            {
              label: "(734) 323-2814",
              href: "tel:7343232814",
            },
            {
              label: "Brighton, MI",
              href: "#",
            },
          ],
        },
        {
          title: "Services",
          items: [
            {
              label: "Lawn Mowing",
              href: "#features",
            },
            {
              label: "Landscaping",
              href: "#features",
            },
            {
              label: "Snow Removal",
              href: "#features",
            },
          ],
        },
      ]}
      copyrightText="© 2025 | Mow Daddy Brighton"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
