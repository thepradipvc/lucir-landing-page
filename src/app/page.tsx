import heroImage from "@/assets/home-page/hero-image.png";
import Button from "@/components/home-page/button";
import Container from "@/components/home-page/container";
import FAQs from "@/components/home-page/faq";
import FeaturesGrid from "@/components/home-page/features-grid";
import Image from "next/image";
import Link from "next/link";
import bgBottom from "@/assets/home-page/bg-bottom.png";
import TemplatesCarousal from "@/components/home-page/carousel";
import starImage from "@/assets/home-page/decorators/star.png";
import curveLineImage from "@/assets/home-page/decorators/curvy-line.png";
import multipleStarsImage from "@/assets/home-page/decorators/multiple-stars.png";
import curvyRingImage from "@/assets/home-page/decorators/curvy-ring.png";
import CallToAction from "@/components/home-page/cta";
import Pricing from "@/components/home-page/pricing";
import Logo from "@/assets/home-page/lucir-light-logo.svg"
import { IconBrandInstagram, IconBrandLinkedin, IconBrandX } from "@tabler/icons-react";
import ContactForm from "@/components/home-page/contact-form";

const HomePage = () => {
  return (
    <div id="top" className="font-inter font-light relative bg-[#F5F8FF] overflow-hidden">
      <Container>
        {/* Navbar */}
        <header className="flex justify-between items-center py-6">
          {/* Logo */}
          <Link href="/">
            <Image src={Logo} height={80} width={120} alt="Lucir" priority />
          </Link>
          <Button>Get Started</Button>
        </header>
      </Container>

      <Container>
        {/* Hero section */}
        <section className="grid sm:grid-cols-2 items-center py-8 md:py-16 gap-2">
          <div className="mb-8 flex-1 relative">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 font-raleway lg:leading-[84px]">
              Building digital product & brands with{" "}
              <span className="text-[#4E47FF]">Lucir</span>
            </h1>
            <p className="text-gray-600 mb-10 max-w-lg md:text-lg">
              Lucir provides a complete solution for creators, entrepreneurs &
              influencers to set up digital storefronts, sell digital products,
              and offer services like coaching or courses.
            </p>
            <Button className="bg-gray-800 hover:bg-gray-950">Launch Now</Button>
            {/* This is just a design element */}
            <div
              aria-hidden
              className="absolute -bottom-10 left-48 w-48 h-48 pointer-events-none rotate-[160deg] mix-blend-color-burn opacity-20 -scale-x-100"
            >
              <Image
                src={curveLineImage}
                width={3072}
                height={1470}
                alt="star image"
                priority
              />
            </div>
          </div>
          <div className="flex-1 relative">
            {/* This is just a design element */}
            <div
              aria-hidden
              className="absolute -top-32 md:-top-36 lg:left-28 w-48 h-48 pointer-events-none rotate-[160deg] mix-blend-color-burn opacity-20 -scale-x-100"
            >
              <Image
                src={starImage}
                width={3072}
                height={1470}
                alt="star image"
                priority
              />
            </div>
            <Image
              src={heroImage}
              alt="hero image"
              width={1412}
              height={1260}
              className="hero-image"
              priority
            />
          </div>
        </section>
      </Container>

      {/* This is just for a background */}
      <div className="bg-[#5D87FF] w-80 h-80 top-[900px] sm:top-[400px] md:top-[700px] absolute blur-[500px] opacity-40"></div>

      <section className="py-8 sm:py-16 relative">
        {/* Showcase templates section */}
        <Container>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-center font-raleway">
            Customize your social appearance
          </h2>
          <p className="md:text-lg text-center text-[#8987A1] mb-10 mt-4">
            Wide range of templates to choose from
          </p>
          {/* This is just a design element */}
          <div
            aria-hidden
            className="absolute w-full left-0 top-16 pointer-events-none mix-blend-color-burn opacity-20"
          >
            <Image
              src={multipleStarsImage}
              height={694}
              width={694}
              alt="star image"
              className="mx-auto"
            />
          </div>
        </Container>
        <TemplatesCarousal />
      </section>

      <Container>
        {/* Features section */}
        <section className="py-16">
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-left font-bold md:text-center text-balance mb-4 font-raleway">
            Everything you need to setup your digital storefronts
          </h2>
          <p className="md:text-lg text-left md:text-center mb-12 text-[#8987A1]">
            Lucir is the easiest way to make money online. All of your courses,
            digital products, and bookings are now hosted within your
            link-in-bio.
          </p>
          <FeaturesGrid />
        </section>
      </Container>

      <Container>
        {/* Pricing section */}
        <section className="py-8 md:py-16">
          <Pricing />
        </section>
      </Container>

      <Container>
        {/* FAQ section */}
        <section className="py-16 relative">
          {/* This is just a design element */}
          <div
            aria-hidden
            className="absolute w-full left-0 -top-20 md:-left-60 md:-top-16 lg:-left-48 lg:-top-20 pointer-events-none mix-blend-color-burn opacity-20"
          >
            <Image
              src={curvyRingImage}
              height={252}
              width={252}
              alt="star image"
            />
          </div>
          <FAQs />
        </section>
      </Container>

      <Container>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-center text-balance mb-12 font-raleway">
            Let’s Get in Touch
          </h2>
          <ContactForm />
      </Container>

      <Container>
        {/* CTA section */}
        <section className="py-16 lg:py-24 relative">
          {/* This is just a design element */}
          <div
            aria-hidden
            className="absolute pointer-events-none rotate-[20deg] mix-blend-color-burn opacity-20 w-[500px] -right-52 -top-28 xl:-right-64 xl:-top-20"
          >
            <Image
              src={curveLineImage}
              width={3072}
              height={1470}
              alt="star image"
            />
          </div>
          <CallToAction />
        </section>
      </Container>

      {/* Footer */}
      <Container>
        <footer className="flex flex-col lg:flex-row justify-between lg:items-center py-8 gap-8 relative">
          {/* Design element */}
          <div
            aria-hidden
            className="absolute w-[800px] left-20 -translate-x-1/2 -translate-y-1/2 top-0 lg:-top-20 lg:left-32 xl:left-10 2xl:-left-10 pointer-events-none mix-blend-color-burn opacity-20"
          >
            <Image
              src={starImage}
              width={3072}
              height={1470}
              alt="star image"
            />
          </div>

          {/* Links section */}
          <div className="flex gap-4 flex-col lg:flex-row">
            <Link
              href="/refund-policy"
              className="font-medium hover:underline hover:text-blue-500 hover:underline-offset-8"
            >
              Refund Policy
            </Link>
            <Link
              href="/privacy-policy"
              className="font-medium hover:underline hover:text-blue-500 hover:underline-offset-8"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="font-medium hover:underline hover:text-blue-500 hover:underline-offset-8"
            >
              Terms and Conditions
            </Link>
          </div>

          {/* Social and brand section */}
          <div className="flex items-center gap-6">
            {/* Social Icons */}
            <div className="flex gap-4">
              {/* X (Twitter) */}
              <Link
                href="https://x.com/lucir_io"
                className="text-gray-600 hover:text-blue-500 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandX size={20} />
              </Link>
              {/* LinkedIn */}
              <Link
                href="https://www.linkedin.com/company/lucir"
                className="text-gray-600 hover:text-blue-700 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandLinkedin size={20} />
              </Link>
              {/* Instagram */}
              <Link
                href="https://www.instagram.com/lucir.io"
                className="text-gray-600 hover:text-pink-600 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandInstagram size={20} />
              </Link>
            </div>
          </div>
        </footer>
      </Container>

      <div
        aria-hidden
        className="absolute bottom-0 md:-bottom-28 pointer-events-none"
      >
        <Image
          src={bgBottom}
          width={2880}
          height={2320}
          priority
          alt="bg-image"
        />
      </div>
    </div>
  );
};

export default HomePage;
