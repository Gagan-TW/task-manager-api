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
Module.exports = {
    createTask
};
