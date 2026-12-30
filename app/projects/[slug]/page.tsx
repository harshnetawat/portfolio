import { notFound } from "next/navigation";
import { projects, stack } from "../../../lib/projects";
import { Links } from "../../Links";
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
export default async function Detail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params,
    p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <article className="detail">
      <a href="/#projects">← All projects</a>
      <h1>{p.name}</h1>
      <p>
        {p.problem} {p.features}
      </p>
      <Links p={p} />
      <img
        width="1440"
        height="900"
        src={"/" + p.slug + ".png"}
        alt={p.name + " demo screenshot"}
      />
      <small>{stack}</small>
      {[
        ["Architecture", p.design],
        ["Database design", p.schema],
        ["Key decision", p.decision],
        ["Challenge", p.challenge],
        ["Next steps", p.next],
      ].map(([h, t]) => (
        <div key={h}>
          <h3>{h}</h3>
          <p>{t}</p>
        </div>
      ))}
    </article>
  );
}
