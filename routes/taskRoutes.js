const { handleCreateTask, handleGetTasks, handleGetTaskById, handleUpdateTask, handleDeleteTask } = require('../controller/taskController');
const sendJSON = require('../utils/sendJSON');

function handleRoutes(req, res) {
  if (req.method === 'POST' && req.url === '/tasks') {
    return handleCreateTask(req, res);
  }

  if (req.method === 'GET' && req.url === '/tasks') {
    return handleGetTasks(req, res);
  }

  if (req.method === 'GET' && req.url.startsWith('/tasks/')) {
    const id = parseInt(req.url.split('/')[2]);
    return handleGetTaskById(req, res, id);
  }

  if (req.method === 'PUT' && req.url.startsWith('/tasks/')) {
    const id = parseInt(req.url.split('/')[2]);
    return handleUpdateTask(req, res, id);
  }

  if (req.method === 'DELETE' && req.url.startsWith('/tasks/')) {
    const id = parseInt(req.url.split('/')[2]);
    return handleDeleteTask(req, res, id);
  }
  return sendJSON(res, 404, { error: 'Route not found' });
}

module.exports = handleRoutes;
