function validateTask(task) {
  if (!task.title) {
    return { valid: false, message: 'Title is required' };
  }
 
  return { valid: true };
}

module.exports = validateTask;