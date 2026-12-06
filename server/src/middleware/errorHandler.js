export function notFound(req, res) {
  res.status(404).json({ message: 'Not found.' });
}

/**
 * Only errors explicitly marked `expose` reach the client. Everything else
 * is logged on the server and returned as a generic message.
 */
// eslint-disable-next-line no-unused-vars
export function errorHandler(error, req, res, next) {
  const status = Number(error.status) || 500;

  if (status >= 500 && !error.expose) {
    console.error('[api]', error);
  }

  res.status(status).json({
    message:
      error.expose && error.message
        ? error.message
        : 'Something went wrong. Please try again later.',
  });
}
