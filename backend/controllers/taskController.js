const Task = require('../models/Task');

// PRIVACY RULE: every query below filters by BOTH the task _id (when given)
// AND userId: req.user.id, so a user can never read, modify or delete
// another user's task. Foreign task ids simply look like "not found" (404).

// GET /api/tasks
exports.getTasks = async (req, res) => {
  try {
    // Scoped to the authenticated user only
    const tasks = await Task.find({ userId: req.user.id }).sort({ dueDate: 1 });
    res.json({ tasks });
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching tasks' });
  }
};

// POST /api/tasks
exports.createTask = async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    if (!title || !dueDate) {
      return res.status(400).json({ message: 'Title and due date are required' });
    }

    // Ownership is set from the token, never from the request body
    const task = await Task.create({
      userId: req.user.id,
      title,
      description: description || '',
      priority: priority || 'Medium',
      dueDate,
    });

    res.status(201).json({ task });
  } catch (err) {
    res.status(500).json({ message: 'Server error creating task' });
  }
};

// PUT /api/tasks/:id
exports.updateTask = async (req, res) => {
  try {
    const { title, description, priority, dueDate, status } = req.body;

    if (!title || !dueDate) {
      return res.status(400).json({ message: 'Title and due date are required' });
    }

    // Filter by _id AND userId — a foreign task id matches nothing, so 404
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      {
        title,
        description: description || '',
        priority: priority || 'Medium',
        dueDate,
        status: status || 'Pending',
      },
      { new: true, runValidators: true }
    );

    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ task });
  } catch (err) {
    res.status(500).json({ message: 'Server error updating task' });
  }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
  try {
    // Same ownership filter — only the owner's task can be deleted
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error deleting task' });
  }
};

// PATCH /api/tasks/:id/toggle — flip Pending <-> Completed
exports.toggleTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user.id });
    if (!task) return res.status(404).json({ message: 'Task not found' });

    task.status = task.status === 'Pending' ? 'Completed' : 'Pending';
    await task.save();

    res.json({ task });
  } catch (err) {
    res.status(500).json({ message: 'Server error toggling task' });
  }
};
