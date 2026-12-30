export const projects = [
  {
    slug: "task-manager",
    name: "Daymark",
    type: "Task manager",
    problem: "Find what’s due and move work from a to-do list to done.",
    features: "Private boards, date filters, search and status updates.",
    design:
      "The board reads the signed-in user’s tasks through a Next.js route. Search and filters run in the browser on that private list.",
    schema:
      "Each task has one owner, a title, a calendar date and a status. An index on the owner helps retrieve a personal board.",
    decision:
      "A due date is stored as a validated YYYY-MM-DD string. This keeps a day from shifting when a visitor changes time zones.",
    challenge:
      "Hiding another person’s tasks in the interface is insufficient. Every update and deletion checks the task ID and the owner together. Tests attempt both actions from a second session.",
    next: "Add recurring tasks and a local-time preference for the overdue filter.",
    url: process.env.TASK_URL,
    repo: process.env.TASK_REPO,
  },
  {
    slug: "mini-store",
    name: "Stillroom",
    type: "E-commerce demo",
    problem: "Try an entire purchase without giving out card details.",
    features:
      "Product admin, cart quantities, simulated checkout and order history.",
    design:
      "Catalog reads are public. Signed-in shoppers edit their own carts. A single database transaction creates an order and clears its cart.",
    schema:
      "A cart item joins a user and product with a quantity. Orders store the user, total in cents and a JSON snapshot of line items.",
    decision:
      "The server calculates totals from stored prices. Integer cents avoid rounding errors in currency arithmetic.",
    challenge:
      "Changing or deleting a catalog item must preserve past purchases. An integration test checks that the saved total survives deletion.",
    next: "Add inventory reservations and retry conflicting checkouts.",
    url: process.env.STORE_URL,
    repo: process.env.STORE_REPO,
  },
  {
    slug: "blog-cms",
    name: "Margin",
    type: "Blog & CMS",
    problem: "Keep rough ideas private until they’re ready for readers.",
    features: "Author accounts, drafts, publishing, revisions and deletion.",
    design:
      "A shared Next.js endpoint returns public posts and the viewer’s own drafts. Author and administrator permissions are enforced at write time.",
    schema:
      "Posts store title, text, publication status, author, update time and an optional demo workspace. Publication queries use a workspace and status index.",
    decision:
      "The editor saves plain text. React escapes it on display, keeping submitted markup out of the page.",
    challenge:
      "Public posts and private samples use the same table. Filtering by the session’s workspace before checking visibility prevents demo articles from appearing publicly.",
    next: "Add version history and individual article URLs.",
    url: process.env.BLOG_URL,
    repo: process.env.BLOG_REPO,
  },
];
export type Project = (typeof projects)[number];
export const stack =
  "Next.js · TypeScript · Tailwind CSS · Better Auth · PostgreSQL · Prisma";
