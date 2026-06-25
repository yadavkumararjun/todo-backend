const express = require('express');
const todoItemRouter = express.Router();
const todoItemController = require("../controllers/todoItemController");

todoItemRouter.get("/todos",todoItemController.getItems);
todoItemRouter.post("/todos",todoItemController.postAddItem);
todoItemRouter.delete("/todos/:id",todoItemController.deleteItem);
todoItemRouter.patch("/todos/:id",todoItemController.toggleCompleteItem);

module.exports = todoItemRouter;