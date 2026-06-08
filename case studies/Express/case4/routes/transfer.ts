import { Router } from "express";
import { validate } from "../middleware/validate";
import { RedeemSchema, TransferSchema } from "../schema/schema";
import { ApiError, InsufficientPointsError } from "../errors/ApiError";
import { members } from "../db";

const router = Router();


router.post("/redeem", validate(RedeemSchema), (req, res) => {
  const { customerId, points } = req.body;

  const member = members.find(m => m.id === customerId);
  if (!member) throw new ApiError(404, "Customer not found");

  if (member.points < points) throw new InsufficientPointsError();

  member.points -= points;

  res.json({
    status: "success",
    data: { remainingPoints: member.points },
  });
});


router.post("/transfer", validate(TransferSchema), (req, res) => {
  const { fromCustomerId, toCustomerId, points } = req.body;

  const sender = members.find(m => m.id === fromCustomerId);
  const receiver = members.find(m => m.id === toCustomerId);

  if (!sender) throw new ApiError(404, "Sender not found");
  if (!receiver) throw new ApiError(404, "Receiver not found");

  if (sender.points < points) throw new InsufficientPointsError();

  sender.points -= points;
  receiver.points += points;

  res.json({
    status: "success",
    data: {
      from: sender.id,
      to: receiver.id,
      transferred: points,
      senderRemaining: sender.points,
    },
  });
});

export default router;
