const { z } = require("zod");

const createSchema = z.object({
  title: z.string().min(1, "Title is required"),
  content: z.string().min(1, "Content is required"),
  coverImage: z
    .string()
    .url("coverImage must be a valid URL")
    .optional()
    .or(z.literal("").transform(() => undefined)),
  author: z.string().optional(),
  tags: z.array(z.string()).optional(),
  published: z.boolean().optional(),
});

const updateSchema = createSchema.partial();

const validate = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: parsed.error.issues,
    });
  }
  req.body = parsed.data;
  next();
};

module.exports = {
  validateBlogCreate: validate(createSchema),
  validateBlogUpdate: validate(updateSchema),
};
