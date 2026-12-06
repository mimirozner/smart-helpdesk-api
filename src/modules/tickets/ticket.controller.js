
import ticketService from "./ticket.service.js";

// GET /tickets
const getAllTickets = (req, res) => {
  const tickets = ticketService.getAllTickets();

  res.status(200).json({
    success: true,
    data: tickets,
  });
};

// GET /tickets/:id
const getTicketById = (req, res) => {
  const ticket = ticketService.getTicketById(req.params.id);

  res.status(200).json({
    success: true,
    data: ticket,
  });
};

// POST /tickets
const createTicket = (req, res) => {
  const newTicket = ticketService.createTicket(req.body);

  res.status(201).json({
    success: true,
    data: newTicket,
  });
};

// PUT /tickets/:id
const updateTicket = (req, res) => {
  const updatedTicket = ticketService.updateTicket(
    req.params.id,
    req.body
  );

  res.status(200).json({
    success: true,
    data: updatedTicket,
  });
};

// DELETE /tickets/:id
const deleteTicket = (req, res) => {
  const deletedTicket = ticketService.deleteTicket(req.params.id);

  res.status(200).json({
    success: true,
    message: "Ticket deleted successfully",
    data: deletedTicket,
  });
};

export default {
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
};
