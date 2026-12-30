import { Project, projects } from "../lib/projects";
export function Links({ p }: { p: Project }) {
  const url =
    p.url ||
    (process.env.BETTER_AUTH_URL?.startsWith("http://localhost:")
      ? "http://localhost:" + (3001 + projects.indexOf(p))
      : null);
  return (
    <div className="actions">
      {url ? (
        <a className="btn" href={url}>
          {url.includes("localhost") ? "Local demo" : "Live demo"} ↗
        </a>
      ) : (
        <span>Deployment pending</span>
      )}
      <a
        className="line"
        href={p.repo || "https://github.com/harshnetawat/" + p.slug}
      >
        GitHub ↗
      </a>
    </div>
  );
}
