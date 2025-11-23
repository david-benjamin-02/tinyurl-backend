const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

module.exports = function () {
  const app = express();

  app.use(helmet());

  const FRONTEND_URL = process.env.FRONTEND_URL

  app.use(cors({
    origin: FRONTEND_URL
  }));

  app.use(express.json());

  return app;
};
