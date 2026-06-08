import { z } from "zod";

export const RedeemSchema = z.object({
  customerId: z.uuid(),
  points: z.number().int().positive(),
});

export const TransferSchema = z.object({
  fromCustomerId: z.uuid(),
  toCustomerId: z.uuid(),
  points: z.number().int().positive(),
});
