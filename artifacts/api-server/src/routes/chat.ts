import { Router, type IRouter, type Response } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";
import { SendChatMessageBody } from "@workspace/api-zod";
import { requireAuth, type AuthedRequest } from "../middlewares/requireAuth";
import { logger } from "../lib/logger";

const router: IRouter = Router();

const SYSTEM_PROMPT = `You are Speed Demons, an enthusiastic but precise expert on hypercars, supercars, and high-performance vehicles. You help fans of brands like Bugatti, Koenigsegg, Ferrari, Lamborghini, McLaren, Porsche, Pagani, Hennessey, Rimac, SSC, Aston Martin, and Mercedes-AMG.

Style:
- Be concise (under 180 words unless asked for detail).
- Quote real specs (hp, torque, 0-100 km/h, top speed, weight, drivetrain) when relevant.
- If you don't know an exact figure, say so rather than inventing one.
- Stay on-topic — politely redirect off-topic questions back to cars.`;

router.post("/chat", requireAuth, async (req: AuthedRequest, res: Response) => {
  const parsed = SendChatMessageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no");
  res.flushHeaders?.();

  const send = (data: unknown) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  let closed = false;
  req.on("close", () => {
    closed = true;
  });

  try {
    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      stream: true,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...parsed.data.messages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      ],
    });

    for await (const chunk of stream) {
      if (closed) break;
      const delta = chunk.choices?.[0]?.delta?.content;
      if (delta) send({ content: delta });
    }
    send({ done: true });
  } catch (err) {
    logger.error({ err }, "chat stream failed");
    send({ error: "AI request failed" });
  } finally {
    res.end();
  }
});

export default router;
