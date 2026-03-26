const http = require('http');
const handleRoutes = require('./routes/taskRoutes');

const server = http.createServer((req, res) => {
  handleRoutes(req, res);
});
server.listen(3001, () => {
  console.log('Server is running on http://localhost:3001');
});