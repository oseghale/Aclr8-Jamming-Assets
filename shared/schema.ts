import { z } from "zod";

export const dummySchema = z.object({
  status: z.string(),
});
