import { Site } from "@/components/Site";

export default function Resume() {
  return <Site title="Resume" intro="Experience, skills and education. Contact: zraihan07@gmail.com" cards={[
    {"title": "DevOps and Cloud Tools Infrastructure Engineer", "meta": "Supernal Aero, Sep 2021 – 2026", "points": ["Jenkins AI plug-ins in CI/CD", "CI/CD on heterogeneous HPC build nodes", "Export control alignment with security and compliance teams"]},
    {"title": "Sr. Software Engineer (contract)", "meta": "Corning (SpiderCloud), Mar – Aug 2021", "points": ["Subversion, Git and Jenkins", "Build server automation"]},
    {"title": "Staff Configuration Management Engineer", "meta": "Huawei/Futurewei, Oct 2018 – Feb 2021", "points": ["CI/CD and release support", "Cloud code synchronization pipelines"]},
    {"title": "Build & Release / DevOps Engineer", "meta": "Moasis Global, Nov 2014 – Oct 2018", "points": ["Deployments on AWS", "SVN to Git migration", "Docker containerization"]},
    {"title": "Build & Release / DevOps Engineer", "meta": "Rodan + Fields, Apr 2012 – Nov 2014", "points": ["Windows and Linux build and release for Hybris e-commerce"]},
    {"title": "Software Configuration Manager", "meta": "Spirent Communication, Feb 2011 – Mar 2012", "points": ["Build validation in the release flow", "InstallShield installers"]},
    {"title": "Skills", "points": ["Bash, Python, YAML", "Azure, AWS, Jenkins, Bazel, Docker, Harbor", "Past: Kubernetes, Terraform, Puppet, Ansible"]},
    {"title": "Education", "points": ["CSTU: agentic AI and deep learning certificate coursework", "UC Santa Cruz: Certificate in Software Development for Aerospace/Defense", "San Jose State University: computer science coursework", "University of Dhaka: B.S. in Chemistry", "Ohlone College: Six Sigma Green Belt"]}
  ]} />;
}
