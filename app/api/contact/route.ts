import { db } from "../../../lib/db";
import { limited } from "../../../lib/limit";
import { z } from "zod";
export async function POST(r: Request) {
  const fail = (message: string, status: number) =>
    Response.json({ message }, { status });
  if (r.headers.get("origin") !== process.env.BETTER_AUTH_URL)
    return fail("Invalid origin", 403);
  try {
    if (await limited(r, "contact", 5))
      return fail("Please wait a minute and try again.", 429);
    const parsed = z
      .object({
        name: z.string().trim().min(1).max(80),
        email: z.email().max(254),
        message: z.string().trim().min(10).max(2000),
      })
      .safeParse(await r.json().catch(() => null));
    if (!parsed.success)
      return fail(
        "Check your email and enter a message of 10 to 2,000 characters.",
        400,
      );
    await db.message.create({ data: parsed.data });
    return Response.json({ message: "Thank you! Your message was saved." });
  } catch {
    return fail("Could not save your message. Please email me directly.", 503);
  }
}
