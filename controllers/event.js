/*
    Instruction: setup the event controller with the following functions:
    - getEvents - Retrieve all events (use `populate()` to get organizer details)
    - getEvent - Retrieve a specific event (use `populate()` to get organizer details)
    - AddNewEvent - Add a new event
    - updateEvent - Update an event
    - deleteEvent - Delete an event
*/

const Event = require("../models/event");

async function getEvents(category, sortBy, page = 1, itemsPerPage = 10) {
  let filter = {};

  if (category) {
    filter.category = category;
  }

  let sort = {};
  if (sortBy === "date-asc") sort = { date: 1 };
  else if (sortBy === "date-desc") sort = { date: -1 };
  else if (sortBy === "asc") sort = { title: 1 };
  else if (sortBy === "desc") sort = { title: -1 };
  else sort = { _id: -1 };

  return await Event.find(filter)
    .populate("organizer")
    .limit(itemsPerPage)
    .skip((page - 1) * itemsPerPage)
    .sort(sort);
}

async function getEvent(id) {
  return await Event.findById(id).populate("organizer");
}

async function addEvent(data) {
  const newEvent = new Event(data);
  await newEvent.save();
  return newEvent;
}

async function updateEvent(id, data) {
  return await Event.findByIdAndUpdate(id, data, { new: true });
}

async function deleteEvent(id) {
  return await Event.findByIdAndDelete(id);
}

module.exports = {
  getEvents,
  getEvent,
  addEvent,
  updateEvent,
  deleteEvent,
};
