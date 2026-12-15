# SDC360 Guided Practice 2.3: Install and Integrate Mongoose into MEAN

Patrick Gonzalez | SDC360 Web Application Development

This guided practice starts with the provided MEAN starter application and adds Mongoose so the application can store
users in MongoDB.

## Changes made
- `package.json`: added `mongoose` 7.2.3 and updated the package versions.
- `config/env/development.js`: added the MongoDB connection string (`mongodb://127.0.0.1/mean-book`).
- `config/mongoose.js`: connects to MongoDB and registers the User model.
- `app/models/user.server.model.js`: the `UserSchema` (firstName, lastName, email, username, password).
- `app/controllers/user.server.controller.js`: `create` saves a new user from the request body.
- `app/routes/user.server.routes.js`: routes `POST /users` to the controller.
- `config/express.js`: loads the user routes; `server.js` loads Mongoose before Express.

## Run and test
```
npm install
npm start
```
In Git Bash:
```
curl -X POST -H "Content-Type: application/json" -d '{"firstName":"Patrick","lastName":"Gonzalez","email":"patrick.gonzalez@example.com","username":"pgonzalez","password":"Pa$$word1"}' localhost:3000/users
```

## Screenshots
1. Starter application running before any changes

![Starter app](screenshot_1_starter_app_running.png)

2. Server running with Mongoose integrated

![Server running](screenshot_2_server_running_with_mongoose.png)

3. Git Bash showing the user was added

![Git Bash](screenshot_3_gitbash_user_added.png)

4. VS Code terminal showing the saved user

![VS Code terminal](screenshot_4_vscode_terminal_user_added.png)
