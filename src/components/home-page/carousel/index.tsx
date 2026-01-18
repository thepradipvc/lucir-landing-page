"use client";

import React from "react";
import Slider from "react-slick";
// import template1 from "@/assets/home-page/templates/template1.png";
// import template2 from "@/assets/home-page/templates/template2.png";
// import template3 from "@/assets/home-page/templates/template3.png";
// import template4 from "@/assets/home-page/templates/template4.png";
// import template5 from "@/assets/home-page/templates/template5.png";
// import template6 from "@/assets/home-page/templates/template6.png";
// import template7 from "@/assets/home-page/templates/template7.png";
// import template8 from "@/assets/home-page/templates/template8.png";
// import template9 from "@/assets/home-page/templates/template9.png";
// import template10 from "@/assets/home-page/templates/template10.png";
// import template11 from "@/assets/home-page/templates/template11.png";
// import template12 from "@/assets/home-page/templates/template12.png";
// import template13 from "@/assets/home-page/templates/template13.png";
// import template14 from "@/assets/home-page/templates/template14.png";

import Template15 from "@/assets/home-page/templates/template15.png";
import Template16 from "@/assets/home-page/templates/template16.png";
import Template17 from "@/assets/home-page/templates/template17.png";
import Template18 from "@/assets/home-page/templates/template18.png";
import Template19 from "@/assets/home-page/templates/template19.png";
import Template20 from "@/assets/home-page/templates/template20.png";
import Template21 from "@/assets/home-page/templates/template21.png";
import Template22 from "@/assets/home-page/templates/template22.png";
import Template23 from "@/assets/home-page/templates/template23.png";
import Template24 from "@/assets/home-page/templates/template24.png";
import Template25 from "@/assets/home-page/templates/template25.png";

import Image from "next/image";

function TemplatesCarousal() {
  const slides = [
    // template1,
    // template2,
    // template3,
    // template4,
    // template5,
    // template6,
    // template7,
    // template8,
    // template9,
    // template10,
    // template11,
    // template12,
    // template13,
    // template14,
    Template15,
    Template16,
    Template17,
    Template18,
    Template19,
    Template20,
    Template21,
    Template22,
    Template23,
    Template24,
    Template25,
  ];

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 1,
    showArrows: false,
    autoplay: true,
    speed: 300,
    pauseOnHover: false,
    responsive: [
      {
        breakpoint: 1800,
        settings: {
          slidesToShow: 5,
        },
      },
      {
        breakpoint: 1500,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 550,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <>
      <>
        <link
          rel="stylesheet"
          type="text/css"
          charSet="UTF-8"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick.min.css"
        />
        <link
          rel="stylesheet"
          type="text/css"
          href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.8.1/slick-theme.min.css"
        />
      </>

      <div className="flex flex-col gap-5 max-w-[2000px] mx-auto">
        <div className="w-full">
          <Slider {...settings}>
            {slides?.map((item, index) => (
              <div
                className="flex items-center justify-center w-max pointer-events-none"
                key={index}
              >
                <Image
                  src={item}
                  alt={`Slide ${index}`}
                  width="240"
                  height="500"
                  priority
                  quality={100}
                />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
}

export default TemplatesCarousal;
