const { getAllComments, addComment } = require('../data/store');

function listComments(_req, res) {
  res.render('comments', {
    title: 'Comments',
    comments: getAllComments(),
    message: null
  });
}

function createComment(req, res) {
  const author = req.user ? req.user.username : 'guest';
  const text = req.body.text || '';
  if (text.trim()) {
    addComment(author, text);
  }
  res.render('comments', {
    title: 'Comments',
    comments: getAllComments(),
    message: text.trim() ? 'Comment submitted.' : 'Please enter a comment.'
  });
}

module.exports = {
  listComments,
  createComment
};
