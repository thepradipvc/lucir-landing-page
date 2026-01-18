"use client";

import { useState } from "react";

type FAQItem = {
  question: string;
  answer: string[];
};

function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="bg-white p-4 rounded-xl">
      <button
        className="flex justify-between items-center w-full text-left"
        onClick={onToggle}
      >
        <span className="text-lg font-medium">{item.question}</span>
        {isOpen ? (
          <IconDash className="w-4 h-4 text-gray-500" />
        ) : (
          <IconPlus className="w-5 h-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="mt-2 text-[#8987A1]">
          {item.answer.map((line, index) => (
            <p key={index} className="mb-2">
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqItems: FAQItem[] = [
    {
      question: "What is Lucir?",
      answer: [
        "Lucir is a Link in Bio platform that consolidates all your products, brands, and services into a single, customizable page, making it easier for your followers to engage with your content and offerings.",
        "And also gives you the freedom to perform everything at one platform.",
      ],
    },
    {
      question: "Is my data secure?",
      answer: [
        "We prioritize your security. Our platform uses industry-standard encryption and secure payment gateways to protect your data and transactions.",
      ],
    },
    // {
    //   question: "Is there a free plan available?",
    //   answer: [
    //     "Absolutely! We offer a free plan to get you started, with the option to upgrade for more advanced features as your business grows.",
    //   ],
    // },
    {
      question: "Are there any hidden charges?",
      answer: [
        "No Hidden Charges! Get started with our free plan that includes all the essential tools to help you launch and grow. You only pay 9% of each sale as a transaction fee—no upfront costs, no surprises. Start your journey with confidence, knowing you’ll have everything you need to succeed!",
      ],
    },
    {
      question: "What support is available if I need help?",
      answer: [
        "If you have any queries, you can react out to us at support@lucir.io",
      ],
    },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-8 justify-between items-start my-12">
      <div className="md:col-span-5 relative md:top-20">
        <h2 className="text-3xl md:text-5xl lg:text-6xl text-center text-[#252432] md:text-left font-bold lg:max-w-sm font-raleway leading-tight">
          Frequently Asked Questions
        </h2>
      </div>
      <div className="flex flex-col gap-2 w-full lg:w-3/5">
        {faqItems.map((item, index) => (
          <FAQAccordionItem
            key={index}
            item={item}
            isOpen={index === openIndex}
            onToggle={() => setOpenIndex(index === openIndex ? -1 : index)}
          />
        ))}
      </div>
    </div>
  );
};

export default FAQs;

const IconPlus = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="25"
    height="25"
    viewBox="0 0 25 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12.5 5.21289V12.2129M12.5 12.2129V19.2129M12.5 12.2129H5.5M12.5 12.2129H19.5"
      stroke="#252432"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconDash = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="17"
    height="2"
    viewBox="0 0 17 2"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M1.5 1.21289H8.5H15.5"
      stroke="#252432"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
