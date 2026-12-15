
import InnerPage from "../components/InnerPage";

export default function WhyMMTech() {
  return (
    <InnerPage
      title="A Dependable Technology Partner"
      subtitle="Why Choose MMTech"
      description="We aim to make business technology simpler to manage, more reliable and aligned with your operational needs."
      items={[
        { title: "Business-Focused", description: "Practical technology solutions based on your business requirements." },
        { title: "Flexible Support", description: "Remote and onsite support arrangements." },
        { title: "Broad IT Coverage", description: "End-user, infrastructure, cloud and security support." },
        { title: "Managed IT Services", description: "Ongoing assistance for your IT operations." },
        { title: "Scalable Solutions", description: "Support arrangements designed to grow with your organisation." },
        { title: "Long-Term Partnership", description: "A dependable relationship focused on your business needs." },
      ]}
    />
  );
}
