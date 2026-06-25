const TodoItem = require("../models/todoItem");

exports.getItems = async (req, res) => {
    try{
        const todoItems = await TodoItem.find();
        res.status(200).json({
            success: true,
            todoItems
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching todo items"
        });
    }
}

exports.postAddItem = async (req, res) => {
    try{
    const { task, date } = req.body;
    const todoItem = new TodoItem({task, date});
    await todoItem.save();
    res.status(201).json({
        success: true,
        message: "Todo Item created successfully" ,
        todo: todoItem,
    });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error creating todo item"
        });
    }
};

exports.deleteItem = async (req, res) => {
    const { id } = req.params;
    await TodoItem.findByIdAndDelete(id);
    res.status(200).json({
        success: true,
        message: "Todo Item deleted successfully"
    });
};
exports.toggleCompleteItem = async (req, res) => {
    const {id}= req.params;
    const todoItem = await TodoItem.findById(id);
    if(!todoItem){
        return res.status(404).json({
            success: false,
            message: "Todo Item not found"
        });
    }
    todoItem.completed = !todoItem.completed;
    await todoItem.save();
    res.status(200).json({
        success: true,
        message: "Todo Item updated successfully" ,
        todoItem
    });
}