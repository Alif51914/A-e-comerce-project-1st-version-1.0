import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  image: { type: String, required: true },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: String, default: "Admin" },
  category: { type: String, default: "ব্লগ" },
  status: { type: String, default: "published" },
}, { timestamps: true });

// slug সরিয়ে দিয়েছি (সমস্যা তৈরি করছিল)
export default mongoose.models.Blog || mongoose.model("Blog", blogSchema);