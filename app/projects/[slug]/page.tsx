import { notFound } from "next/navigation";
import { projects, stack } from "../../../lib/projects";
import { Links } from "../../Links";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
const notes: Record<string, string[]> = {
  "task-manager": [
    "Create a task with a due date",
    "Filter the board to work in progress",
    "Create a task, change its status, then filter the board.",
    "Owner check",
    "Tasks",
    "A second user tries to edit and delete the first user’s task. Both operations must fail.",
  ],
  "mini-store": [
    "Review the cart before checkout",
    "Read the saved order after checkout",
    "Add an item to your cart and choose Simulate checkout. You can edit products in your own demo catalog.",
    "Role and cart checks",
    "Products, carts and orders",
    "Tests cover unauthorized product changes and attempts to use another shopper’s private catalog.",
  ],
  "blog-cms": [
    "Write a post in the editor",
    "Review the saved private draft",
    "Write a draft and publish it inside your private demo. Public readers will never see demo posts.",
    "Author and visibility checks",
    "Posts",
    "A second author cannot edit or delete a post. A signed-out visitor can read it only after publication.",
  ],
};
async function project({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await project(props);
  const title = p.name + " | " + p.type + " case study by Harsh Netawat";
  const description =
    p.problem +
    " " +
    p.features +
    " Explore the architecture, permission tests and live demo.";
  const root = "https://harshnetawat-portfolio.vercel.app";
  const url = root + "/projects/" + p.slug;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [
        {
          url: root + "/" + p.slug + ".png",
          width: 1440,
          height: 900,
          alt: p.name + " demo",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [root + "/" + p.slug + ".png"],
    },
  };
}
export default async function Detail(props: Props) {
  const p = await project(props);
  const [first, second, tryIt, check, records, test] = notes[p.slug];
  return (
    <article className="detail">
      <a href="/#projects">← All projects</a>
      <h1>{p.name}</h1>
      <p>
        {p.problem} {p.features}
      </p>
      <Links p={p} />
      <aside>
        <b>How to try it</b>
        <p>
          Open Live demo and select <strong>Try demo</strong>. No email or
          password is needed. {tryIt} Select Reset demo to restore the samples.
        </p>
      </aside>
      <img
        width={1440}
        height={900}
        src={"/" + p.slug + ".png"}
        alt={p.name + " demo workspace"}
      />
      <small>{stack}</small>
      <h2>Architecture</h2>
      <p>{p.design}</p>
      <ol className="diagram" aria-label="Request path">
        {[
          ["React", "Browser"],
          ["Next.js API", "Better Auth session"],
          ["Server rules", check],
          ["Prisma", records + " in PostgreSQL"],
        ].map(([label, more]) => (
          <li key={label}>
            <b>{label}</b>
            {more}
          </li>
        ))}
      </ol>
      <h2>Database design</h2>
      <p>{p.schema}</p>
      <h2>Key decision</h2>
      <p>{p.decision}</p>
      <h2>Walkthrough</h2>
      <div className="gallery">
        {[first, second].map((label, i) => (
          <figure key={label}>
            <a href={"/" + p.slug + "-" + (i + 1) + ".png"}>
              <img
                loading="lazy"
                src={"/" + p.slug + "-" + (i + 1) + ".png"}
                alt={label}
                width={1280}
                height={840}
              />
            </a>
            <figcaption>
              {i + 1}. {label}
            </figcaption>
          </figure>
        ))}
      </div>
      <h2>Challenge</h2>
      <p>{p.challenge}</p>
      <h2>Permission tests</h2>
      <p>{test}</p>
      <a
        className="line"
        href={
          "https://github.com/harshnetawat/" +
          p.slug +
          "/blob/main/tests/flows.mjs"
        }
      >
        Read the permission tests ↗
      </a>
      <h2>Next steps</h2>
      <p>{p.next}</p>
    </article>
  );
}
