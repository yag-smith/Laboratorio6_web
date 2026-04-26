import postService from "../services/postService.js";
import userRepository from "../repositories/userRepository.js";

// Convierte un string "node, mongo, web" en ["node", "mongo", "web"]
const parseHashtags = (raw) => {
  if (!raw) return [];
  return raw
    .split(",")
    .map((h) => h.trim())
    .filter((h) => h.length > 0);
};

class PostController {
  // GET /posts -> Listar todos los posts
  async getAll(req, res) {
    try {
      const posts = await postService.getPosts();
      res.render("posts", { posts });
    } catch (error) {
      res.status(500).send("Error: " + error.message);
    }
  }

  // GET /posts/new -> Formulario de creación
  async newForm(req, res) {
    try {
      const users = await userRepository.findAll();
      res.render("postForm", { post: null, users, action: "/posts", method: "POST" });
    } catch (error) {
      res.status(500).send("Error: " + error.message);
    }
  }

  // POST /posts -> Crear post
  async create(req, res) {
    try {
      const { userId, title, content, imageUrl, hashtags } = req.body;
      await postService.createPost(userId, {
        title,
        content,
        imageUrl,
        hashtags: parseHashtags(hashtags)
      });
      res.redirect("/posts");
    } catch (error) {
      res.status(400).send("Error al crear el post: " + error.message);
    }
  }

  // GET /posts/:id/edit -> Formulario de edición
  async editForm(req, res) {
    try {
      const post = await postService.getPostById(req.params.id);
      const users = await userRepository.findAll();
      if (!post) return res.status(404).send("Post no encontrado");
      res.render("postForm", {
        post,
        users,
        action: `/posts/${post._id}?_method=PUT`,
        method: "POST"
      });
    } catch (error) {
      res.status(500).send("Error: " + error.message);
    }
  }

  // PUT /posts/:id -> Actualizar post
  async update(req, res) {
    try {
      const { title, content, imageUrl, hashtags, userId } = req.body;
      await postService.updatePost(req.params.id, {
        title,
        content,
        imageUrl,
        hashtags: parseHashtags(hashtags),
        user: userId
      });
      res.redirect("/posts");
    } catch (error) {
      res.status(400).send("Error al actualizar: " + error.message);
    }
  }

  // DELETE /posts/:id -> Eliminar post
  async delete(req, res) {
    try {
      await postService.deletePost(req.params.id);
      res.redirect("/posts");
    } catch (error) {
      res.status(500).send("Error al eliminar: " + error.message);
    }
  }
}

export default new PostController();