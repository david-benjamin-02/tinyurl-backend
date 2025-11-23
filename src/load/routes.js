const linkRoutes = require("../modules/link/link.routes");
const controller = require("../modules/link/link.controller");

module.exports = function (app) {
  // API Routes
  app.use("/api/links", linkRoutes);

  // Health Check
  app.get("/healthz", (req, res) => res.json({ ok: true }));

  // Redirect
  app.get("/:code", controller.redirect);
};
