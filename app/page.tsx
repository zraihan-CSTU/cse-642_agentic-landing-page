type Job = {
  title: string;
  company?: string;
  dates: string;
  bullets: string[];
};

const email = "zahir.raihan@cstu.edu";

const intro =
  "I’m a DevOps Engineer with over 15 years of hands-on experience in CI/CD deployment, build and release management, and DevOps engineering. I’m looking to apply AI agents, LLMs and deep learning to multi-cloud deployment.";

const skillGroups: { label: string; items: string[] }[] = [
  { label: "CI/CD and build", items: ["Jenkins", "Bazel", "CruiseControl", "MS Windows Build"] },
  { label: "Repositories", items: ["Git", "Bitbucket"] },
  { label: "Cloud and containers", items: ["Azure", "AWS EC2 and S3", "Docker", "Harbor", "Kubernetes", "Terraform"] },
  { label: "Languages", items: ["Bash", "Python", "YAML", "InstallShield / MS Installer"] },
  { label: "AI in the pipeline", items: ["Jenkins AI plug-ins", "AI-powered Dockerfiles", "LLMs", "Agentic AI"] },
  { label: "Operating systems", items: ["Ubuntu and other Linux", "Windows 10"] },
];

const jobs: Job[] = [
  {
    title: "DevOps and Cloud Tools Infrastructure Engineer",
    dates: "Sep 2021 to present",
    bullets: [
      "Integrated AI into CI/CD pipelines with Jenkins AI plug-ins, including an AI-powered error explainer and a resource chatbot, to analyze build patterns and speed up root-cause analysis.",
      "Introduced AI monitoring that detects anomalies and automatically fixes problems or rolls back unstable changes in nightly and scheduled builds.",
    ],
  },
  {
    title: "Sr. Software Engineer (contract)",
    company: "Corning Optical Communications (SpiderCloud), via ERG Inc.",
    dates: "Mar 2021 to Aug 2021",
    bullets: [
      "Administered Subversion and Git repositories and Jenkins continuous integration.",
      "Automated installation of new development and build servers.",
      "Monitored nightly and other builds using Git and Jenkins.",
    ],
  },
  {
    title: "Staff Configuration Management Engineer",
    company: "Huawei/Futurewei Technologies, Santa Clara, CA",
    dates: "Oct 2018 to Feb 2021",
    bullets: [
      "Managed version control, merging and branching with Git and Subversion, and automated builds.",
      "Administered and automated CI/CD and configuration management with Jenkins.",
      "Established a cloud code synchronization delivery pipeline across different repository types.",
      "Supported releases end to end: schedules, milestone reviews and project delivery tracking.",
    ],
  },
  {
    title: "Build & Release / DevOps and Cloud Tools Infrastructure Engineer",
    company: "Moasis Global LLC, San Francisco, CA",
    dates: "Nov 2014 to Oct 2018",
    bullets: [
      "Migrated source code from SVN to Git, with history, and moved the build process to Jenkins.",
      "Set up branching and merging in Git and Bitbucket and ran builds with Jenkins, testing with Docker containers.",
      "Supported production Docker containerization, S3 and Glacier backups, and load balancing on AWS.",
    ],
  },
  {
    title: "Build & Release / DevOps Engineer and Cloud Tools Systems Developer",
    company: "Rodan + Fields Dermatologists LLC, San Francisco, CA",
    dates: "Apr 2012 to Nov 2014",
    bullets: [
      "Created and managed multi-platform (Windows and Linux) build and release processes on Hybris using Git, GitHub, Bitbucket and Jenkins.",
      "Automated product releases in Jenkins, running build jobs and Selenium test cases.",
    ],
  },
  {
    title: "Software Configuration Manager and Build & Release Developer",
    company: "Spirent Communications, Calabasas, CA",
    dates: "Feb 2011 to Mar 2012",
    bullets: [
      "Introduced a build validation step in the build and release pipeline that saved time and man hours.",
    ],
  },
];

const education: { name: string; detail: string }[] = [
  {
    name: "California Science and Technology University (CSTU)",
    detail:
      "Certificate coursework: Agentic AI and applications (completed using Vercel), Deep Learning with PyTorch (completed), Advanced Data Structures and Algorithms in Python (ongoing), Machine Learning, LLMs, and Robot Operating Systems (ROS/ROS2).",
  },
  {
    name: "UC Santa Cruz",
    detail:
      "DoD Certification: Certificate in Software Development for Aerospace/Defense Applications. Also a Certificate in Software Development (Perl, C, Python, C#, .NET and Java).",
  },
  {
    name: "San Jose State University",
    detail: "Computer Science coursework toward an M.S.C.S.",
  },
  {
    name: "University of Dhaka, Bangladesh",
    detail: "B.S. in Chemistry.",
  },
  {
    name: "Ohlone College, Fremont, CA",
    detail: "Six Sigma Green Belt Certification.",
  },
];

export default function Page() {
  return (
    <main>
      <header>
        <h1>Zahir Raihan</h1>
        <p className="headline">
          DevOps Engineer building reliable release and cloud automation
        </p>
        <p>{intro}</p>
        <p>
          <a href={`mailto:${email}`}>{email}</a>
        </p>
      </header>

      <section aria-labelledby="skills">
        <h2 id="skills">Skills</h2>
        {skillGroups.map((group) => (
          <div key={group.label}>
            <p className="label">{group.label}</p>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="experience">
        <h2 id="experience">Experience</h2>
        {jobs.map((job) => (
          <article className="job" key={`${job.title}-${job.dates}`}>
            <h3>{job.title}</h3>
            <p className="meta">
              {job.company ? `${job.company} · ` : ""}
              {job.dates}
            </p>
            <ul>
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section aria-labelledby="education">
        <h2 id="education">Education</h2>
        {education.map((e) => (
          <div className="job" key={e.name}>
            <h3>{e.name}</h3>
            <p className="meta">{e.detail}</p>
          </div>
        ))}
      </section>

      <footer>
        <a href={`mailto:${email}`}>Get in touch</a>
      </footer>
    </main>
  );
}
