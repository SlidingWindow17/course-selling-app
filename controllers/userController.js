import { UserModel } from "../models/userModel.js";
import { courseModel } from "../models/courseModel.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/token.js";

const register = async (req, res) => {
  try {
    const { name, email, password, isAdmin = false } = req.body;

    const existing = await UserModel.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await UserModel.create({
      name: name,
      email: email,
      password: hashedPassword,
      isAdmin: isAdmin,
    });

    return res.status(201).json({
      message: "User created",
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const checkPassword = await bcrypt.compare(password, user.password);
    if (!checkPassword) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = generateToken({ id: user._id, email: user.email });

    return res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

const purchases = async (req, res) => {
  const { custObjId } = req.body;

  try {
    const coursePurchased = await courseModel.find({ custObjId: custObjId });
    res.send(coursePurchased);
  } catch (error) {
    res.send("No Course found");
  }
};

const preview = async (req, res) => {
  try {
    const courses = await courseModel.find();
    res.send(courses);
  } catch (error) {
    res.send(error.message);
  }
};

const submit_course = async (req, res) => {
  const { title, price, imgURL } = req.body;
  const coursesAdded = await courseModel.create({ title, price, imgURL });

  res.send("Courses added");
};

export { register, login, preview, submit_course };
