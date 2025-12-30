const express = require("express");

const router = express.Router();

const todoRoute = require("@/routes/todos.route");

router.use("/todos", todoRoute);

module.exports = router;
