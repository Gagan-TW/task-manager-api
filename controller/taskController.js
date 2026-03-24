const parseBody = require('../utils/parseBody');
const sendJSON = require('..utils/sendJSON');
const { createTask } = require('../services/taskService');
const validateTask = require('../validators/taskValidator');

async function handleCreateTask(req, res) {
    const body = await parseBody(req);
    const result = validateTask(body);
    if (!result.valid) {
        return sendJSON(res, 400, { error: result.message });
    }
    const newTask = createTask(body);
    sendJSON(res, 201, newTask);
}

module.exports = {
    handleCreateTask
};