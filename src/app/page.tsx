import Hero from "@/_Components/Ctas/Hero";
import FeatureList from "@/_Components/Content/FeatureList";
import Container from "@/_Components/Layout/Container";

import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <main className="">
        <Container as={"section"} className="">
          {/* Hero Section */}
          <div className="mt-30"></div>
          <Hero
            title="RECOVERY & WELLNESS GROUP"
            tagline="Empowering growth, healing, and transformation through professional coaching and counselling services."
            ctas={[{ label: "Contact Us", href: "/contact" }]}
            imageSrc=""
            imageAlt=""
            imageSize={100}
            itemformat="btn border"
          />
        </Container>
        <Container as={"section"} className="">
          <FeatureList
            heading="Services we Offer"
            subheading="We are here for you"
            features={[
              {
                title: "Life Coaching",
                description:
                  "Unlock your full potential and achieve your personal and professional goals with our Life Coaching services. Our experienced coaches provide guidance, support, and accountability to help you create positive change and live a more fulfilling life.",
                icon: "",
                imageUrl: "/Services/per_Life_Coaching.png",
                imageSize: 100,
                link: { label: "More...", href: "/services/life" },
              },
              {
                title: "Addiction Counseling",
                description:
                  "Compassionate support and evidence-based strategies to help you or your loved one overcome addiction and reclaim a healthy, fulfilling life.",
                icon: "",
                imageUrl: "",
                imageSize: 100,
                link: { label: "More...", href: "/services/addiction" },
              },
              {
                title: "Trauma-Informed Care",
                description:
                  "Compassionate, evidence-based support for individuals impacted by trauma. Our trauma-informed approach ensures safety, trust, and empowerment on your path to healing.",
                icon: "",
                imageUrl: "/Services/per_Trauma_Care.png",
                imageSize: 100,
                link: { label: "More...", href: "/services/trauma" },
              },
              {
                title: "Workplace & Employee Counselling",
                description:
                  "Supporting organizations and their employees with professional counselling services to foster well-being, productivity, and a positive work environment.",
                icon: "",
                imageUrl: "/Services/per_Workplace_Counceling.png",
                imageSize: 100,
                link: { label: "More...", href: "/services/workplace" },
              },
              {
                title: "Career Coaching",
                description: "Description",
                icon: "",
                imageUrl: "/Services/per_Career_Coaching.png",
                imageSize: 100,
                link: { label: "More...", href: "/services/career" },
              },
              {
                title: "Crisis Control",
                description: "Description",
                icon: "",
                imageUrl: "/Services/per_CrisisControl.png",
                imageSize: 100,
                link: { label: "More...", href: "/services/crisis" },
              },
            ]}
          />
        </Container>
      </main>
    </div>
  );
}
