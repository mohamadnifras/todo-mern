const todoService = require('./todo.service');
const ApiResponse = require('../../utils/ApiResponse')

exports.createTodo = async (req, res, next) => {
  try {
    const todo = await todoService.createTodo(req.body);
    res.status(201).json(new ApiResponse(true, "Todo created", todo));
  } catch (error) {
    next(error);
  }
};

exports.getTodos = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const result = await todoService.getTodos(page, limit);
    res.json(new ApiResponse(true, "Todos fetched", result));
  } catch (error) {
    next(error);
  }
};

exports.getTodoById = async (req, res, next) => {
  try {
    const todo = await todoService.getTodoById(req.params.id);

    if (!todo) {
      return res.status(404).json(new ApiResponse(false, "Todo not found"));
    }

    res.json(new ApiResponse(true, "Todo fetched", todo));
  } catch (error) {
    next(error);
  }
};

exports.updateTodo = async (req, res, next) => {
  try {
    const todo = await todoService.updateTodo(req.params.id, req.body);

    if (!todo) {
      return res.status(404).json(new ApiResponse(false, "Todo not found"));
    }

    res.json(new ApiResponse(true, "Todo updated", todo));
  } catch (error) {
    next(error);
  }
};

exports.deleteTodo = async (req, res, next) => {
  try {
    const todo = await todoService.deleteTodo(req.params.id);

    if (!todo) {
      return res.status(404).json(new ApiResponse(false, "Todo not found"));
    }

    res.json(new ApiResponse(true, "Todo deleted"));
  } catch (error) {
    next(error);
  }
};
