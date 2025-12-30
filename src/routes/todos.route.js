const express = require("express");

const taskControllers = require("@/controllers/task.controllers");

const router = express.Router();

router.get("/", taskControllers.getAll);
router.get("/:id", taskControllers.getOne);
router.post("/", taskControllers.create);
router.put("/:id", taskControllers.update);
router.delete("/:id", taskControllers.del);

module.exports = router;
