const tasks = require('../data/tasks');
function createTask(data) {
    const newTask = { 
        id: tasks.length + 1,
        title: data.title,
        completed: false,
        createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    return newTask;
}


function getTasks() {
    return tasks;
}

function getTaskById(id) {
    return tasks.find(task => task.id === id);
}


function updateTask(id, data) {
    const task = getTaskById(id);
    if (!task) {
        return null;
    }
    task.title = data.title;
    return task; 
}

function deleteTask(id) {
    const index = tasks.findIndex(task => task.id === id);  
    if (index === -1) {
        return false;
    }
    tasks.splice(index, 1);
    return true;
}


module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};

