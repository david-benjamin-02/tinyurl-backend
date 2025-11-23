const router = require("express").Router();
const controller = require("./link.controller");

router.post("/", controller.create);
router.get("/", controller.list);
router.get("/:code", controller.stats);
router.delete("/:code", controller.remove);

module.exports = router;
