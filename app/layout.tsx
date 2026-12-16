import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Zahir Raihan | DevOps Engineer",
  description:
    "DevOps Engineer building reliable release and cloud automation.",
};

const css = `
:root {
  --bg: #fafaf7;
  --fg: #1d1d1b;
  --muted: #5c5c57;
  --line: #deded6;
  --accent: #0b5cad;
  --chip: #eeeee7;
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #141412;
    --fg: #ecece6;
    --muted: #a3a39b;
    --line: #2d2d29;
    --accent: #6cb2f5;
    --chip: #22221f;
  }
}
* { box-sizing: border-box; }
html { color-scheme: light dark; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--fg);
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  line-height: 1.6;
}
main { max-width: 760px; margin: 0 auto; padding: 56px 20px 80px; }
h1 { font-size: 2.4rem; line-height: 1.15; margin: 0 0 8px; }
h2 {
  font-size: 1.05rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  border-bottom: 1px solid var(--line);
  padding-bottom: 8px;
  margin: 48px 0 20px;
}
h3 { font-size: 1.05rem; margin: 0; }
a { color: var(--accent); }
.headline { font-size: 1.2rem; color: var(--muted); margin: 0 0 20px; }
.meta { color: var(--muted); font-size: 0.92rem; margin: 2px 0 8px; }
.job { margin-bottom: 28px; }
ul { margin: 6px 0 0; padding-left: 20px; }
li { margin-bottom: 4px; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0 16px; padding: 0; list-style: none; }
.chips li { background: var(--chip); border-radius: 999px; padding: 2px 12px; font-size: 0.92rem; margin: 0; }
.label { font-weight: 600; margin: 14px 0 0; }
footer { margin-top: 56px; color: var(--muted); font-size: 0.9rem; }
@media (max-width: 480px) { h1 { font-size: 1.9rem; } main { padding-top: 36px; } }
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
