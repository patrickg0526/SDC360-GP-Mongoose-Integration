// Load the 'User' Mongoose model
const User = require('mongoose').model('User');

// Create a new 'create' controller method
exports.create = async function (req, res) {
	// Create a new instance of the 'User' Mongoose model
	const user = new User(req.body);

	// Use the 'User' instance's 'save' method to save a new user document
	await user.save()
		.then((response) => {
			console.log(`Value of response: ${response}`);
			res.status(200).send("User Added");
		})
		.catch((error) => {
			console.error(`Could not save user: ${error}`);
			res.status(400).send("Could not add user");
		});
};
