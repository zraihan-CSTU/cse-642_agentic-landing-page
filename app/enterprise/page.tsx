import { Site } from "@/components/Site";

export default function Enterprise() {
  return <Site title="Enterprise initiatives" intro="Larger programs across engineering organizations." cards={[
    { title: "AI adoption in CI", points: ["Jenkins AI plug-ins", "AI monitoring of nightly builds"] },
    { title: "Safety-critical software", meta: "Autonomous Air Mobility, 4+ years", points: ["Cockpit, simulation and battery management software", "Familiar with DO-178A/B/C"] },
    { title: "Compliance", points: ["Export control work with security teams"] },
    { title: "Infrastructure foundations", points: ["Deployment architectures with Kubernetes, Docker and Terraform"] },
  ]} />;
}
