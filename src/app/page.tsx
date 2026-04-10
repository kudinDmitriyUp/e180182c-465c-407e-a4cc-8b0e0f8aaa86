"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="medium"
        background="aurora"
        cardStyle="layered-gradient"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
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
          name: "Collection",
          id: "products",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
      ]}
      brandName="Bee"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "gradient-bars",
      }}
      title="Timeless Style for Bee"
      description="Discover curated apparel designed for comfort, quality, and effortless elegance. Step into Bee and redefine your wardrobe with essentials that last a lifetime."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-beautiful-blonde-woman-wearing-casual-shirt-standing-isolated-white-background-with-happy-cool-smile-face-lucky-person_839833-25329.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pretty-young-spanish-woman-posing-studia-looking-camera-smiling-wearing-grey-owersized-sweater_633478-2978.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-women-shopping_23-2149241335.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beuatiful-woman-nature_23-2148518203.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/handsome-smiling-stylish-hipster-lambersexual-model-modern-man-dressed-red-checkered-shirt-fashion-male-posing-near-skyscraper-street-background-sunglasses-outdoors-sunset_158538-20184.jpg",
          alt: "Customer 5",
        },
      ]}
      avatarText="Loved by thousands"
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text",
          text: "Sustainable Materials",
        },
        {
          type: "text",
          text: "Ethically Sourced",
        },
        {
          type: "text",
          text: "Timeless Design",
        },
        {
          type: "text",
          text: "Premium Comfort",
        },
        {
          type: "text",
          text: "Worldwide Shipping",
        },
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Signature Linen Shirt",
          price: "$89",
          imageSrc: "http://img.b2bpic.net/free-photo/fast-fashion-vs-slow-sustainable-fashion_23-2149134029.jpg",
        },
        {
          id: "2",
          name: "Organic Cotton Tee",
          price: "$45",
          imageSrc: "http://img.b2bpic.net/free-photo/straw-background_74190-2928.jpg",
        },
        {
          id: "3",
          name: "Classic Trouser",
          price: "$120",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-portrait-with-flowers_23-2148830413.jpg",
        },
        {
          id: "4",
          name: "Merino Wool Knit",
          price: "$150",
          imageSrc: "http://img.b2bpic.net/free-photo/cozy-composition-with-knitted-element-yarn-heart-made-threads_169016-52051.jpg",
        },
        {
          id: "5",
          name: "Casual Denim",
          price: "$110",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-waving-fabric-air_23-2151036793.jpg",
        },
        {
          id: "6",
          name: "Essential Blazer",
          price: "$180",
          imageSrc: "http://img.b2bpic.net/free-photo/spring-wardrobe-switch-high-angle_23-2150264188.jpg",
        },
      ]}
      title="Our Latest Collection"
      description="Explore our handpicked selection of seasonal essentials, crafted with care for the conscious dresser."
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Crafted with Intent, Worn with Love."
      buttons={[
        {
          text: "Our Story",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Bee offers the best quality I've found in a boutique shop. Every piece feels intentional and lasts through the seasons."
      rating={5}
      author="Sarah Miller"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/positive-blonde-girl-posing-studio_176420-29646.jpg",
          alt: "Sarah Miller",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiley-stylish-woman-talking-phone-outdoors_23-2148777577.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-women-with-bags-talking-going-shopping-street_23-2147950278.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-cheerful-caucasian-female-beautiful-formal-outfit-with-gray-stylish-suit-pants_181624-52037.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-brunette-woman-standing-bricks-wall-with-happy-cool-smile-face-lucky-person_839833-8060.jpg",
          alt: "User 5",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Shipping Times",
          content: "We ship orders within 2-3 business days using eco-friendly packaging.",
        },
        {
          id: "2",
          title: "Return Policy",
          content: "You can return unworn items within 30 days for a full refund.",
        },
        {
          id: "3",
          title: "Sizing Guide",
          content: "Each product page includes detailed measurements to help you find your perfect fit.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about our shopping process, sizing, and shipping."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Shop",
              href: "#products",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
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
      logoText="Bee Clothing"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
