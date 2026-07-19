const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
  console.log('A user connected');
  
  socket.on('chat message', (data) => {
    io.emit('chat message', data);
  });
});

// This tells the server to use the port the cloud provides, or 3000 if local
const port = process.env.PORT || 3000;

http.listen(port, () => {
  console.log(`Server running on port ${port}`);
});