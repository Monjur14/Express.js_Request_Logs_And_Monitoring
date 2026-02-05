const express = require("express");
const app = express();
const requestLogMiddleware = require("./middleware/requestLog.middleware");
const { getRequestLogs } = require("./InMemoryDB/requestlogs");
const { getAllUsers, getUserById, createUser } = require("./InMemoryDB/userStore");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogMiddleware);


// Get All Users Endpoint with Pagination
app.get("/users", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;

  const allUsers = getAllUsers();
  const startIndex = (page - 1) * limit;
  const paginatedUsers = allUsers.slice(startIndex, startIndex + limit);

  res.json({
    success: true,
    page,
    limit,
    total: allUsers.length,
    data: paginatedUsers,
  });
});

// Get All Users Endpoint with Pagination
app.get("/all-users", (req, res) => {
  const allUsers = getAllUsers();

  res.json({
    success: true,
    data: allUsers,
  });
});

// Get User by ID Endpoint
app.get("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = getUserById(id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User with ID ${id} not found`,
    });
  }

  res.json({ success: true, data: user });
});


// Add User Endpoint
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Name and email are required",
    });
  }

  const newUser = createUser({ name, email });

  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser,
  });
});

// Get Request Logs Endpoint
app.get("/get-request-logs", (req, res) =>{
    const logs = getRequestLogs();
    res.json({
        success: true,
        length: logs.length,
        data: logs
    })
})

module.exports = app;
