
import InnerPage from "../components/InnerPage";

export default function Industries() {
  return (
    <InnerPage
      title="IT Support Across Business Sectors"
      subtitle="Industries We Serve"
      description="We support organisations across the GCC with IT services suited to their operational requirements."
      items={[
        { title: "General Contracting", description: "IT support for office teams, project offices and business operations." },
        { title: "Manpower Supply", description: "Employee devices, business email and IT administration." },
        { title: "Equipment Rental", description: "Reliable IT systems for rental operations and office teams." },
        { title: "Facility Management", description: "Technology support for administrative and operational teams." },
        { title: "Industrial Services", description: "Infrastructure and IT support for industrial businesses." },
        { title: "Trading Companies", description: "Business systems, networks, email and end-user support." },
      ]}
    />
  );
}
