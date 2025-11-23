const createApp = require("./load/express");
const loadRoutes = require("./load/routes");
const errorHandler = require("./middleware/error.middleware");

const app = createApp();

loadRoutes(app);
app.use(errorHandler);

module.exports = app;
