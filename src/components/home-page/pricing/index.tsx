import React from "react";

const Pricing = () => {
  return (
    <div className="bg-black p-10 md:px-20 mx-auto max-w-5xl rounded-lg flex flex-col items-center text-center text-white my-6 lg:my-12 ">
      <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-center text-balance mb-4 font-raleway">
        Pricing plans
      </h2>
      <h3 className="text-2xl md:text-4xl lg:text-5xl font-medium mt-6 text-center text-balance lg:mt-12 ">
        Everything is Free for now
      </h3>
      <p className="text-[#8987A1] text-center text-sm font-light mt-4">
        Note*: 9% transaction fees will be charged on every sale you get on our
        platform
      </p>
    </div>
  );
};

export default Pricing;
