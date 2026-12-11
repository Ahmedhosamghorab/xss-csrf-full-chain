/**
 * In-memory synthetic data store for the local lab application.
 * Uses only synthetic test accounts and sample data.
 */

const users = [
  {
    id: 1,
    username: 'alice',
    password: 'alice123',
    email: 'alice@shop.test',
    displayName: 'Alice Tester',
    bio: 'Synthetic primary test user for lab exercises.',
    role: 'user'
  },
  {
    id: 2,
    username: 'bob',
    password: 'bob123',
    email: 'bob@shop.test',
    displayName: 'Bob Tester',
    bio: 'Secondary synthetic test user.',
    role: 'user'
  },
  {
    id: 3,
    username: 'admin',
    password: 'admin123',
    email: 'admin@shop.test',
    displayName: 'Lab Admin',
    bio: 'Synthetic lab administrator account.',
    role: 'admin'
  }
];

const comments = [
  {
    id: 1,
    author: 'alice',
    text: 'Welcome to the ExploitX local lab application.',
    createdAt: '2026-12-01T10:00:00Z'
  },
  {
    id: 2,
    author: 'bob',
    text: 'Testing comments and search functionality with sample data.',
    createdAt: '2026-12-01T10:05:00Z'
  }
];

const emailChangeRequests = [];

function findUserByUsername(username) {
  return users.find((u) => u.username === username) || null;
}

function findUserById(id) {
  return users.find((u) => u.id === id) || null;
}

function getAllComments() {
  return comments;
}

function addComment(author, text) {
  const entry = {
    id: comments.length + 1,
    author,
    text,
    createdAt: new Date().toISOString()
  };
  comments.push(entry);
  return entry;
}

function updateProfile(userId, { displayName, bio }) {
  const user = findUserById(userId);
  if (!user) return null;
  if (typeof displayName === 'string') user.displayName = displayName;
  if (typeof bio === 'string') user.bio = bio;
  return user;
}

function updateEmail(userId, newEmail) {
  const user = findUserById(userId);
  if (!user) return null;
  const oldEmail = user.email;
  user.email = newEmail;
  const record = {
    id: emailChangeRequests.length + 1,
    userId: user.id,
    username: user.username,
    oldEmail,
    newEmail,
    changedAt: new Date().toISOString()
  };
  emailChangeRequests.push(record);
  return { user, record };
}

function searchItems(query) {
  if (!query) return { comments: [], users: [] };
  const q = query.toLowerCase();
  return {
    comments: comments.filter(
      (c) =>
        c.text.toLowerCase().includes(q) ||
        c.author.toLowerCase().includes(q)
    ),
    users: users
      .filter(
        (u) =>
          u.username.toLowerCase().includes(q) ||
          u.displayName.toLowerCase().includes(q)
      )
      .map((u) => ({
        username: u.username,
        displayName: u.displayName,
        bio: u.bio
      }))
  };
}

module.exports = {
  users,
  comments,
  emailChangeRequests,
  findUserByUsername,
  findUserById,
  getAllComments,
  addComment,
  updateProfile,
  updateEmail,
  searchItems
};
