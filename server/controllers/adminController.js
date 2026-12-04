import User from "../models/User.js";
export async function listUsers(_req, res) {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json({ users });
}
