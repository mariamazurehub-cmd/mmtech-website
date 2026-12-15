
import InnerPage from "../components/InnerPage";

export default function Services() {
  return (
    <InnerPage
      title="Complete IT Services for Your Business"
      subtitle="Our Services"
      description="From employee support to business-critical infrastructure, MMTech helps businesses manage their technology."
      items={[
        { title: "Desktop & Laptop Support", description: "Windows administration, troubleshooting, device support and employee assistance." },
        { title: "Microsoft 365 & Google Workspace", description: "Business email, accounts, collaboration and configuration." },
        { title: "Network & Firewall", description: "Office networking, Wi-Fi, firewall administration and connectivity." },
        { title: "Server & Backup", description: "Server management, maintenance and backup monitoring." },
        { title: "Azure & Disaster Recovery", description: "Azure cloud operations, infrastructure and DR support." },
        { title: "Endpoint Security & IT Assets", description: "Antivirus, endpoint protection, software and asset management." },
      ]}
    />
  );
}
