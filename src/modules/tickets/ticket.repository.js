
import { randomUUID } from "crypto";

let tickets = [];

// Get all tickets
const getAll = () => {
  return tickets;
};

// Get ticket by ID
const getById = (id) => {
  return tickets.find((ticket) => ticket.id === id);
};

// Create a new ticket
const create = (ticketData) => {
  const newTicket = {
    id: randomUUID(),
    ...ticketData,
    createdAt: new Date().toISOString(),
  };

  tickets.push(newTicket);

  return newTicket;
};

// Update an existing ticket
const update = (id, ticketData) => {
  const index = tickets.findIndex(
    (ticket) => ticket.id === id
  );

  if (index === -1) {
    return null;
  }

  tickets[index] = {
    ...tickets[index],
    ...ticketData,
  };

  return tickets[index];
};

// Delete a ticket
const remove = (id) => {
  const index = tickets.findIndex(
    (ticket) => ticket.id === id
  );

  if (index === -1) {
    return null;
  }

  const deletedTicket = tickets[index];

  tickets.splice(index, 1);

  return deletedTicket;
};

// Get tickets by category ID
const getByCategoryId = (categoryId) => {
  return tickets.filter(
    (ticket) => ticket.categoryId === categoryId
  );
};

export default {
  getAll,
  getById,
  create,
  update,
  remove,
  getByCategoryId,
};
