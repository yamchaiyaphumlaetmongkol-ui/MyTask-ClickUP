import type { NextApiRequest, NextApiResponse } from "next";
import { renderTrpcPanel } from "trpc-ui";
import { appRouter } from "~/server/api/root";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).send(
    renderTrpcPanel(appRouter as any, {
      url: "http://localhost:3000/api/trpc",
      transformer: "superjson",
    })
  );
}
