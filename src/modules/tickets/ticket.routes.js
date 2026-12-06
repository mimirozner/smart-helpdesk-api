import express from "express";
import ticketController from "./ticket.controller.js";
import validate from "../../middlewares/validate.js";

import {
  createTicketSchema,
  updateTicketSchema,
} from "../../schemas/tickets.schema.js";

const router = express.Router();

router.get("/", ticketController.getAllTickets);

router.get("/:id", ticketController.getTicketById);

router.post(
  "/",
  validate(createTicketSchema),
  ticketController.createTicket
);

router.put(
  "/:id",
  validate(updateTicketSchema),
  ticketController.updateTicket
);

router.delete("/:id", ticketController.deleteTicket);

export default router;