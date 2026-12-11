const { searchItems } = require('../data/store');

function search(req, res) {
  const query = typeof req.query.q === 'string' ? req.query.q : '';
  const results = searchItems(query);
  res.render('search', {
    title: 'Search',
    query,
    results
  });
}

module.exports = {
  search
};
