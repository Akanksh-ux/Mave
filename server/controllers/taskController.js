const { pool } = require("../src/config/db");

// Create Task
const createTask = async (req, res) => {
  try {
    const { title, description, status, due_date, user_id } = req.body;

    const [result] = await pool.execute(
      "INSERT INTO tasks (title, description, status, due_date, user_id) VALUES (?, ?, ?, ?, ?)",
      [title, description, status, due_date, user_id]
    );

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      taskId: result.insertId,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Tasks
const getTasks = async (req, res) => {
  try {
    const [tasks] = await pool.execute("SELECT * FROM tasks");

    res.status(200).json({
      success: true,
      tasks,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Task
const getTask = async (req, res) => {
  try {
    const { id } = req.params;

    const [task] = await pool.execute(
      "SELECT * FROM tasks WHERE id = ?",
      [id]
    );

    if (task.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.status(200).json({
      success: true,
      task: task[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Task
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, due_date } = req.body;

    await pool.execute(
      "UPDATE tasks SET title=?, description=?, status=?, due_date=? WHERE id=?",
      [title, description, status, due_date, id]
    );

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Task
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.execute("DELETE FROM tasks WHERE id = ?", [id]);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
};