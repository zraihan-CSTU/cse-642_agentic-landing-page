import { Site } from "@/components/Site";

export default function Services() {
  return <Site title="Services" intro="How I can help your engineering team." cards={[
    { title: "CI/CD pipelines", points: ["Jenkins pipeline design", "Build server automation"] },
    { title: "Cloud infrastructure", points: ["Azure and AWS setup", "Containers and infrastructure as code"] },
    { title: "AI-assisted DevOps", points: ["Build error explanation", "Anomaly detection with auto-fix and rollback"] },
    { title: "Source and release management", points: ["Git, Bitbucket and SVN", "Release support"] },
  ]} />;
}
