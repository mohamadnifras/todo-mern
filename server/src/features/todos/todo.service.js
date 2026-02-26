const Todo = require('./todo.model');

exports.createTodo = async (data) => {
  return await Todo.create(data);
};

exports.getTodos = async (page, limit) => {
  const skip = (page - 1) * limit;

  const [todos, total] = await Promise.all([
    Todo.find().skip(skip).limit(limit).sort({ createdAt: -1 }),
    Todo.countDocuments(),
  ]);

  return {
    todos,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
};

exports.getTodoById = async (id) => {
  return await Todo.findById(id);
};

exports.updateTodo = async (id, data) => {
  return await Todo.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteTodo = async (id) => {
  return await Todo.findByIdAndDelete(id);
};


