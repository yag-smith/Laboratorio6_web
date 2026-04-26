import Post from "../models/Post.js";

class PostRepository {
  async create(post) {
    return await Post.create(post);
  }

  async findAll() {
    return await Post.find().populate("user").sort({ createdAt: -1 });
  }

  async findById(id) {
    return await Post.findById(id).populate("user");
  }

  async findByUser(userId) {
    return await Post.find({ user: userId }).populate("user");
  }

  async update(postId, postData) {
    // Forzamos updatedAt y validadores en cada actualización
    return await Post.findByIdAndUpdate(
      postId,
      { ...postData, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
  }

  async delete(postId) {
    return await Post.findByIdAndDelete(postId);
  }
}

export default new PostRepository();