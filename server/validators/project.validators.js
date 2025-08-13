// server/validators/project.validators.js
const { z } = require("zod");

const createSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  link: z.string().url().optional().or(z.literal("").transform(() => undefined)),
  techStack: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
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
  validateProjectCreate: validate(createSchema),
  validateProjectUpdate: validate(updateSchema),
};
