// This is a placeholder for the auth middleware.
// We will implement the actual JWT verification later.
module.exports = function (req, res, next) {
  // For testing, we'll add a dummy user to the request object.
  req.user = { id: '60d21b4667d0d8992e610c85' }; // Replace with a valid user ID from your DB
  next();
};
