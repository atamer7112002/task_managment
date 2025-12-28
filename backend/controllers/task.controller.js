const db = require('../config/db');

exports.getAllTasks = (req, res) => {
    const userId = req.user.id;
    db.all(`SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC`, [userId], (err, rows) => {
        if (err) return res.status(500).json({ message: 'Error fetching tasks' });
        res.status(200).json(rows);
    });
};

exports.createTask = (req, res) => {
    const { title, description } = req.body;
    const userId = req.user.id;

    if (!title) {
        return res.status(400).json({ message: 'Title is required' });
    }

    db.run(
        `INSERT INTO tasks (user_id, title, description) VALUES (?, ?, ?)`,
        [userId, title, description || ''],
        function (err) {
            if (err) return res.status(500).json({ message: 'Error creating task' });
            // Retrieve the newly created task to return it
            db.get(`SELECT * FROM tasks WHERE id = ?`, [this.lastID], (err, task) => {
                if (err) return res.status(500).json({ message: 'Error retrieving created task' });
                res.status(201).json(task);
            });
        }
    );
};

exports.updateTask = (req, res) => {
    const { status } = req.body;
    const taskId = req.params.id;
    const userId = req.user.id;

    if (!['pending', 'in_progress', 'done'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
    }

    db.run(
        `UPDATE tasks SET status = ? WHERE id = ? AND user_id = ?`,
        [status, taskId, userId],
        function (err) {
            if (err) return res.status(500).json({ message: 'Error updating task' });
            if (this.changes === 0) return res.status(404).json({ message: 'Task not found or unauthorized' });
            res.status(200).json({ message: 'Task updated successfully', status });
        }
    );
};

exports.deleteTask = (req, res) => {
    const taskId = req.params.id;
    const userId = req.user.id;

    db.run(
        `DELETE FROM tasks WHERE id = ? AND user_id = ?`,
        [taskId, userId],
        function (err) {
            if (err) return res.status(500).json({ message: 'Error deleting task' });
            if (this.changes === 0) return res.status(404).json({ message: 'Task not found or unauthorized' });
            res.status(200).json({ message: 'Task deleted successfully' });
        }
    );
};
