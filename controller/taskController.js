const parseBody = require('../utils/parseBody');
const sendJSON = require('../utils/sendJSON');
const { createTask, getTasks, getTaskById, updateTask, deleteTask } = require('../services/taskService');
const validateTask = require('../validators/taskValidator');

async function handleCreateTask(req, res) {
    const body = await parseBody(req);

    const result = validateTask(body);
    if (!result.valid) {
        return sendJSON(res, 400, { error: result.error });
    }

    const newTask = createTask(body);
    return sendJSON(res, 201, newTask);
}

function handleGetTasks(req, res) {
    const tasks = getTasks();
    return sendJSON(res, 200, tasks);
}

function handleGetTaskById(req, res, id) {
    const task = getTaskById(id);
    if (!task) {
        return sendJSON(res, 404, { error: 'Task not found' });
    }
    return sendJSON(res, 200, task);
}

    
async function handleUpdateTask(req, res, id) {
    const body = await parseBody(req);
    const task = updateTask(id, body);
    if (!task) {
        return sendJSON(res, 404, { error: 'Task not found' });
    }
    return sendJSON(res, 200, task);
}

function handleDeleteTask(req, res, id) {
    const success = deleteTask(id); 
    if (!success) {
        return sendJSON(res, 404, { error: 'Task not found' });
    }
    return sendJSON(res, 204);
}


module.exports = {
    handleCreateTask,
    handleGetTasks,
    handleGetTaskById,
    handleUpdateTask,
    handleDeleteTask
};