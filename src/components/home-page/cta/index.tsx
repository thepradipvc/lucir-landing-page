import Button from "../button";

const CallToAction = () => {
  return (
    <div className="bg-black p-8 md:px-20 mx-auto max-w-5xl rounded-lg flex flex-col items-center text-center">
      <h2 className="text-white text-4xl sm:text-5xl md:text-6xl tracking-tight font-raleway font-bold">
        One you one link
      </h2>
      <p className="text-white mt-4 sm:text-lg md:text-xl">
        Claim your free shareable link now.
      </p>
      <div className="flex mt-5">
        <Button>Get Started</Button>
      </div>
    </div>
  );
};

export default CallToAction;
