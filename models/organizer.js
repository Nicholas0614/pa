/*
    instruction: setup the organizer schema according to the following requirements:
    - name: (String, required)
    - bio: (String) - A brief biography or description of the organizer
    - contact: (String) - Contact information for the organizer
*/
const mongoose = require("mongoose");
const { Schema, model } = mongoose;

const OrganizerSchema = new Schema({
  name: { type: String, required: true },
  bio: { type: String },
  contact: { type: String },
});

const Organizer = model("Organizer", OrganizerSchema);

module.exports = Organizer;
