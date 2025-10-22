/*
    instruction: setup the routes for the organizer entity according to the following requirements:
    - `GET /organizers`: List all organizers
    - `GET /organizers/:id`: Get a specific organizer by its id
    - `POST /organizers`: Add a new organizer
    - `PUT /organizers/:id`: Update an organizer
    - `DELETE /organizers/:id`: Delete an organizer
*/

const express = require("express");
const router = express.Router();

const {
  getOrganizers,
  getOrganizer,
  addOrganizer,
  updateOrganizer,
  deleteOrganizer,
} = require("../controllers/organizer");

router.get("/", async (req, res) => {
  try {
    const organizers = await getOrganizers();
    res.status(200).send(organizers);
  } catch (e) {
    res
      .status(500)
      .send({ message: "Error fetching organizers", error: e.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const organizer = await getOrganizer(req.params.id);
    if (!organizer)
      return res.status(404).send({ message: "Organizer not found" });
    res.status(200).send(organizer);
  } catch (e) {
    res
      .status(500)
      .send({ message: "Error fetching organizer", error: e.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, bio, contact } = req.body;

    if (!name || !bio || !contact) {
      return res.status(400).send({ message: "Missing required fields" });
    }

    const newOrganizer = await addOrganizer(req.body);
    res.status(201).send(newOrganizer);
  } catch (e) {
    res
      .status(400)
      .send({ message: "Error creating Organizer", error: e.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updatedOrganizer = await updateOrganizer(req.params.id, req.body);
    if (!updatedOrganizer)
      return res.status(404).send({ message: "Organizer not found" });
    res.status(200).send(updatedOrganizer);
  } catch (e) {
    res
      .status(400)
      .send({ message: "Error updating Organizer", error: e.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await deleteOrganizer(req.params.id);
    res.status(200).send({ message: "Organizer deleted" });
  } catch (e) {
    res.status(400).send({ message: "Error deleting place", error: e.message });
  }
});

module.exports = router;
