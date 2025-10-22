/*
    instruction: setup the event routes according to the following requirements:
    - `GET /events`: List all events with sorting, pagination and filtering
    - `GET /events/:id`: Get a specific event by its id
    - `POST /events`: Add a new event
    - `PUT /events/:id`: Update an event
    - `DELETE /events/:id`: Delete an event
*/

const express = require("express");
const router = express.Router();

const {
  getEvent,
  getEvents,
  addEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/event");

router.get("/", async (req, res) => {
  try {
    const category = req.query.category;
    const sortBy = req.query.sortBy;
    const page = parseInt(req.query.page) || 1;
    const events = await getEvents(category, sortBy, page);
    res.status(200).send(events);
  } catch (e) {
    res
      .status(500)
      .send({ message: "Error fetching events", error: e.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const event = await getEvent(req.params.id);
    res.status(200).send(event);
  } catch (e) {
    res.status(500).send({ message: "Error fetching event", error: e.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, organizer, date, location, category, description } =
      req.body;

    if (
      !title ||
      !organizer ||
      !date ||
      !location ||
      !category ||
      !description
    ) {
      return res.status(400).send({ message: "Missing required fields" });
    }

    const newEvent = await addEvent(req.body);
    res.status(201).send(newEvent);
  } catch (e) {
    res
      .status(400)
      .send({ message: "Error creating Organizer", error: e.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updatedEvent = await updateEvent(req.params.id, req.body);
    if (!updatedEvent)
      return res.status(404).send({ message: "Organizer not found" });
    res.status(200).send(updatedEvent);
  } catch (e) {
    res
      .status(400)
      .send({ message: "Error updating Organizer", error: e.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await deleteEvent(req.params.id);
    res.status(200).send({ message: "Organizer deleted" });
  } catch (e) {
    res.status(400).send({ message: "Error deleting place", error: e.message });
  }
});

module.exports = router;
