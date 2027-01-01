const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse({
    body: req.body,
    params: req.params,
    query: req.query,
  });

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  const { body, params, query } = result.data;

  if (body !== undefined) {
    req.body = body;
  }

  if (params !== undefined) {
    req.params = params;
  }

  if (query !== undefined) {
    req.query = query;
  }

  next();
};

export default validate;