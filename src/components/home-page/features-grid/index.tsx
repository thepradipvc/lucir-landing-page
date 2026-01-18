import { FC } from "react";
import LinkInBioIcon from "@/assets/home-page/features-icons/link-in-bio-feature-icon.png";
import SocialTemplatesIcon from "@/assets/home-page/features-icons/social-templates-feature-icon.png";
import CalendarIcon from "@/assets/home-page/features-icons/session-booking-feature-icon.png";
import CourseBuilderIcon from "@/assets/home-page/features-icons/course-builder-feature-icon.png";
import NewsletterIcon from "@/assets/home-page/features-icons/newsletter-feature-icon.png";
import StrategyCoachingIcon from "@/assets/home-page/features-icons/strategy-coaching-feature-icon.png";
import Image, { StaticImageData } from "next/image";

const features = [
  {
    icon: LinkInBioIcon,
    title: "Mobile Optimized 'Link-in-Bio' Store",
    description:
      "Easily create a mobile-optimized 'Link-in-Bio' store to showcase your brand, sell products, and connect with your audience.",
    comingSoon: false,
  },
  {
    icon: SocialTemplatesIcon,
    title: "Social Media Templates",
    description:
      "Access customizable social media templates to create eye-catching posts and maintain a cohesive brand aesthetic across platforms.",
    comingSoon: false,
  },
  {
    icon: CalendarIcon,
    title: "1:1 Event Scheduling",
    description:
      "Enable seamless calendar invites and booking to manage appointments and events directly through your store.",
    comingSoon: false,
  },
  {
    icon: NewsletterIcon,
    title: "Email List/Newsletter",
    description:
      "Build and grow your audience with an integrated email list and newsletter feature, perfect for direct communication.",
    comingSoon: false,
  },
  {
    icon: StrategyCoachingIcon,
    title: "Webinar Coaching",
    description:
      "Host engaging webinars to connect with your audience and share your expertise. Inspire, educate, and grow your community directly from your platform.",
    comingSoon: true,
  },
  {
    icon: CourseBuilderIcon,
    title: "Course Builder",
    description:
      "Create and sell courses effortlessly with our integrated course builder, designed to engage and educate your audience.",
    comingSoon: true,
  },
];

interface FeatureCardProps {
  icon: StaticImageData;
  title: string;
  description: string;
  comingSoon?: boolean;
}

const FeatureCard: FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  comingSoon,
}) => (
  <div className="p-6 rounded-lg bg-white">
    <div className="w-12 h-12 mb-4">
      <Image src={icon} width={93} height={89} alt={title} />
    </div>
    <h3 className="text-lg font-semibold mb-2">
      {title}
      <br />
      {comingSoon && <span className="text-[#5D87FF]">(coming soon)</span>}
    </h3>
    <p className="text-[#8987A1] text-sm">{description}</p>
  </div>
);

const FeaturesGrid = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    {features.map((feature, index) => (
      <FeatureCard key={index} {...feature} />
    ))}
  </div>
);

export default FeaturesGrid;
