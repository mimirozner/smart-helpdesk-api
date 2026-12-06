
import ticketRepository from "./ticket.repository.js";
import categoryRepository from "../categories/category.repository.js";
import AppError from "../../utils/AppError.js";

// Get all tickets
const getAllTickets = () => {
  return ticketRepository.getAll();
};

// Get ticket by ID
const getTicketById = (id) => {
  const ticket = ticketRepository.getById(id);

  if (!ticket) {
    throw new AppError("Ticket not found", 404);
  }

  return ticket;
};

// Create a new ticket
const createTicket = (ticketData) => {
  const category = categoryRepository.getById(
    ticketData.categoryId
  );

  if (!category) {
    throw new AppError("Category not found", 404);
  }

  return ticketRepository.create({
    ...ticketData,
    status: "open",
  });
};

// Update a ticket
const updateTicket = (id, ticketData) => {
  const ticket = ticketRepository.getById(id);

  if (!ticket) {
    throw new AppError("Ticket not found", 404);
  }

  if (ticketData.categoryId) {
    const category = categoryRepository.getById(
      ticketData.categoryId
    );

    if (!category) {
      throw new AppError("Category not found", 404);
    }
  }

  return ticketRepository.update(id, ticketData);
};

// Delete a ticket
const deleteTicket = (id) => {
  const ticket = ticketRepository.getById(id);

  if (!ticket) {
    throw new AppError("Ticket not found", 404);
  }

  return ticketRepository.remove(id);
};

export default {
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  deleteTicket,
};
