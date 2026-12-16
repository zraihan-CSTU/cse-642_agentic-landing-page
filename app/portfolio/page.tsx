import { Site } from "@/components/Site";

export default function Portfolio() {
  return <Site title="Portfolio" intro="Selected work." cards={[
    { title: "AI-Powered Error Explainer", meta: "Jenkins AI plug-in", points: ["Explains build errors inside Jenkins"] },
    { title: "Resource AI Chatbot", meta: "Jenkins AI plug-in", points: ["Chat assistant for Jenkins resources"] },
    { title: "Nightly build monitoring", meta: "AI anomaly detection", points: ["Auto-fix and rollback for nightly builds"] },
    { title: "Code sync pipelines", meta: "Huawei / Futurewei", points: ["Cloud code synchronization"] },
  ]} />;
}
