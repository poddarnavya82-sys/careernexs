import { createServerFn } from "@tanstack/react-start";

export const sendChat = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => data as import("./chat.server").ChatRequest)
  .handler(async ({ data }) => {
    const { runChat } = await import("./chat.server");
    return runChat(data);
  });
