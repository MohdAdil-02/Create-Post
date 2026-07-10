import axiosInstance from "./axiosInstance";
import { POSTS_PATH } from "../utils/constants";

// GET /posts — confirmed backend route (app.js)
export async function fetchPosts() {
  const { data } = await axiosInstance.get(POSTS_PATH);
  return data.posts;
}

// POST /posts — confirmed backend route (app.js)
// Backend expects multipart/form-data with fields: "image" (file), "caption" (text)
export async function createPost({ image, caption }) {
  const formData = new FormData();
  formData.append("image", image);
  formData.append("caption", caption);

  const { data } = await axiosInstance.post(POSTS_PATH, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data.post;
}
