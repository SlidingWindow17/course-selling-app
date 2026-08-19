import { z } from "zod";

const signUpSchema = z.object({
  name: z.string().trim().min(3).max(100),
  email: z.string().trim().min(3).max(100).email(),
  password: z.string().min(3).max(100),
});

const signInSchema = signUpSchema.omit({ name: true, isAdmin: true });

const signUpValidation = (req, res, next) => {
  const result = signUpSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Incorrect format",
      error: result.error.flatten(),
    });
  }

  req.body = result.data;

  next();
};

const signInValidation = (req, res, next) => {
  const result = signInSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      message: "Incorrect format",
      error: result.error.flatten(),
    });
  }
  req.body = result.data;

  next();
};

export { signUpValidation, signInValidation };
