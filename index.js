const express = require("express");
const consign = require("consign");
const boot = require("./libs/boot");

const app = express();

consign()
  .include("models")
  .then("libs/middlewares.js")
  .include("routes")
  .into(app);

if (require.main === module) {
  boot(app);
}

module.exports = app;
