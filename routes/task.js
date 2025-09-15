const express = require('express');
const router = express.Router();
const { getTask, createTask, getTasks, editTask, deleteTask } = require('../controllers/task');

router.get('/tasks/:id', getTask);
router.post('/create', createTask);
router.get('/tasks', getTasks);
router.patch('/tasks/:id', editTask);
router.delete('/tasks/:id', deleteTask);

module.exports = router;
