const express = require('express');
const router = express.Router();
const controller = require('../controllers/task.controller');
const verifyToken = require('../middleware/auth');

router.use(verifyToken);

router.get('/', controller.getAllTasks);
router.post('/', controller.createTask);
router.put('/:id', controller.updateTask);
router.delete('/:id', controller.deleteTask);

module.exports = router;
