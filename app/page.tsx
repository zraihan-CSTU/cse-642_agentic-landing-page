import { Site } from "@/components/Site";

export default function Home() {
  return <Site title="Zahir Raihan, DevOps Engineer" intro="Over 15 years in CI/CD, build and release management and DevOps, now adding agentic AI to the pipeline." cards={[
    {"title": "Build and release", "points": ["Jenkins CI/CD and build automation", "Git and Bitbucket branching and merging"]},
    {"title": "Cloud and containers", "points": ["Azure and AWS", "Docker and Harbor"]},
    {"title": "AI integration", "points": ["Jenkins AI plug-ins for faster root-cause analysis", "NVIDIA CUDA setup for AI workloads"]},
    {"title": "Contact", "points": ["zraihan07@gmail.com"]}
  ]} />;
}
