function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: Object.values(error.errors).map((item) => item.message).join(" "),
    });
  }

  return res.status(500).json({
    success: false,
    message: "Something went wrong on the server. Please try again.",
  });
}

module.exports = { notFound, errorHandler };
