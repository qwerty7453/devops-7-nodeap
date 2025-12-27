var express = require('express');
var app = express();
// Respond with "Welcome to Node-app" for requests to root "/"
app.get('/', function (req, res) {
res.send('Welcome to Node-app');
});
// Listen on port 3000 or environment port
app.listen(process.env.PORT || 3000);
module.exports = app;
