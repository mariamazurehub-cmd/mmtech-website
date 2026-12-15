
import InnerPage from "../components/InnerPage";

export default function About() {
  return (
    <InnerPage
      title="Your Trusted IT Support Partner"
      subtitle="About MMTech"
      description="MMTech, a unit of Muriyala Group, provides practical IT support and managed technology services for businesses across the GCC."
      items={[
        { title: "Our Mission", description: "To help businesses operate confidently through dependable, secure and practical IT solutions." },
        { title: "Our Approach", description: "We work as an extension of your team, understanding your requirements and supporting your daily IT operations." },
        { title: "Our Commitment", description: "To build long-term business relationships through responsive support and reliable technology services." },
      ]}
    />
  );
}
