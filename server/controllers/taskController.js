import Task from "../models/Task.js";
import fs from "fs";
import path from "path";

export async function listTasks(req, res) {
  const filter = {};
  if (req.query.status && req.query.status !== "All") filter.status = req.query.status;
  if (req.query.priority) filter.priority = req.query.priority;
  const tasks = await Task.find(filter).populate("createdBy", "name email").sort({ createdAt: -1 });
  res.json({ tasks });
}
export async function createTask(req, res) {
  const { title, description, status, priority, dueDate } = req.body;
  if (!title || title.trim().length < 3 || title.trim().length > 120)
    return res.status(400).json({ message: "Title must be 3-120 characters" });
  const task = await Task.create({ title, description, status, priority, dueDate: dueDate || null, createdBy: req.user._id });
  res.status(201).json({ task });
}
export async function getTask(req, res) {
  const task = await Task.findById(req.params.id).populate("createdBy", "name email");
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ task });
}
export async function updateTask(req, res) {
  if (req.body.title !== undefined && (req.body.title.trim().length < 3 || req.body.title.trim().length > 120))
    return res.status(400).json({ message: "Title must be 3-120 characters" });
  const allowed = ["title", "description", "status", "priority", "dueDate"];
  const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ task });
}
export async function deleteTask(req, res) {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  task.attachments.forEach(file => { try { fs.unlinkSync(path.resolve(file.path)); } catch {} });
  await task.deleteOne();
  res.json({ message: "Task deleted" });
}
export async function addAttachment(req, res) {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  const file = req.file;
  if (!file) return res.status(400).json({ message: "Choose a PNG or JPG file" });
  const attachment = { filename: file.filename, originalName: file.originalname, mimetype: file.mimetype, size: file.size, path: file.path };
  task.attachments.push(attachment);
  await task.save();
  res.status(201).json({ task });
}
export async function removeAttachment(req, res) {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  const file = task.attachments.id(req.params.attachmentId);
  if (!file) return res.status(404).json({ message: "Attachment not found" });
  try { fs.unlinkSync(path.resolve(file.path)); } catch {}
  file.deleteOne();
  await task.save();
  res.json({ task });
}
