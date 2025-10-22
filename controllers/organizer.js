/*
    instruction: setup the organizer controller with the following functions:
    - getOrganizers - Retrieve all organizers
    - getOrganizer - Retrieve a specific organizer
    - AddNewOrganizer - Add a new organizer
    - updateOrganizer - Update an organizer
    - deleteOrganizer - Delete an organizer
*/

const Organizer = require("../models/organizer");

async function getOrganizers() {
  return await Organizer.find();
}

async function getOrganizer(id) {
  return await Organizer.findById(id);
}

async function addOrganizer(data) {
  const newOrganizer = new Organizer(data);
  await newOrganizer.save();
  return newOrganizer;
}

async function updateOrganizer(id, data) {
  return await Organizer.findByIdAndUpdate(id, data, { new: true });
}

async function deleteOrganizer(id) {
  return await Organizer.findByIdAndDelete(id);
}

module.exports = {
  getOrganizers,
  getOrganizer,
  addOrganizer,
  updateOrganizer,
  deleteOrganizer,
};
