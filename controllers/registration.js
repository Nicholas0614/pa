/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/
const Registration = require("../models/registration");

async function getRegistration(id) {
  return await Registration.findById(id);
}

async function addRegistration(data) {
  const newRegistration = new Registration(data);
  await newRegistration.save();
  return newRegistration;
}

module.exports = { getRegistration, addRegistration };
