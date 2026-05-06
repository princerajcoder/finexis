import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "Finexis", // Unique app ID
  name: "Finexis",
  retryFunction: async (attempt) => ({
    delay: Math.pow(2, attempt) * 1000, // Exponential backoff
    maxAttempts: 2,
  }),
});