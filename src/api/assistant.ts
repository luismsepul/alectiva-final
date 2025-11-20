import { apiRequest } from "./client";

export interface ChatResponse {
  response: string;
}

export async function chatWithAssistant(prompt: string): Promise<string> {
  const data = await apiRequest<ChatResponse>("assistant", "/chat", {
    method: "POST",
    body: JSON.stringify({ prompt }),
  });
  return data.response;
}