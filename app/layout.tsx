import "./style.css";
import { Theme } from "./Controls";
export const metadata = {
  title: "Harsh Netawat | Full-stack developer · Class of 2028",
  description:
    "Third-year B.Tech student seeking software development internships and junior roles. Explore full-stack projects and Python work.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header>
          <nav>
            <a href="/" className="brand">
              HN<span>.</span>
            </a>
            <div className="actions">
              <a href="/#projects">Projects</a>
              <a href="/#about">About</a>
              <a href="/#contact">Contact</a>
              <Theme />
            </div>
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer>
          <b>Harsh Netawat</b>
          <a href="https://github.com/harshnetawat">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/harsh-netawat-aa41a2347/">
            LinkedIn ↗
          </a>
        </footer>
      </body>
    </html>
  );
}
