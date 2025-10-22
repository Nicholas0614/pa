/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/
const express = require("express");
const router = express.Router();

const {
  getRegistration,
  addRegistration,
} = require("../controllers/registration");

router.get("/:id", async (req, res) => {
  try {
    const registration = await getRegistration(req.params.id);
    res.status(200).send(registration);
  } catch (e) {
    res.status(500).send({ message: "Error fetching event", error: e.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { event, name, email, phone, registrationDate } = req.body;

    if (!event || !name || !email || !phone || !registrationDate) {
      return res.status(400).send({ message: "Missing required fields" });
    }

    const newRegistration = await addRegistration(req.body);
    res.status(201).send(newRegistration);
  } catch (e) {
    res
      .status(400)
      .send({ message: "Error creating Registration", error: e.message });
  }
});

module.exports = router;
