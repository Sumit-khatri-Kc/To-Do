To-Do List

This project lets you add and save tasks.

Start the project

Run these commands:

npm install
npm run dev

Open http://localhost:3000 to see the website.

MongoDB

The project needs MongoDB to save your tasks.

Copy .env.example and name the copy .env. Add your MongoDB connection string to the .env file.

Try the API

Open requests.http in VS Code. Start the server, then send the requests to add, view, update, and delete tasks.

Main files

server.js starts the project.

models/Task.js describes a task.

routes/tasks.js lists the API addresses.

controllers/tasks.js handles tasks.

public/index.html, public/styles.css, and public/app.js make the website.
