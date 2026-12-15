
import { z } from "zod";

export const requestSchema = z.object({
    resource: z.string().min(1),
    subject: z.string().min(1)
});
