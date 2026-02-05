const users = Array.from({ length: 20000 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
}));

function getAllUsers() {
  return users;
}

function getUserById(id) {
  return users.find((u) => u.id === id);
}

function createUser(user) {
  const newUser = { id: users.length + 1, ...user };
  users.push(newUser);
  return newUser;
}

module.exports = { getAllUsers, getUserById, createUser };
