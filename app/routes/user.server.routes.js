// Load the 'users' controller
const users = require('../../app/controllers/user.server.controller');

// Define the routes module's method
module.exports = function (app) {
	// Set up the 'users' base routes
	app.route('/users').post(users.create);
};
