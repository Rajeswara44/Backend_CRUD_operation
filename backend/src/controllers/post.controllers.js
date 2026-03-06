import { Post } from "../modals/post.models.js";
import mongoose from "mongoose";

const createPost = async (req, res) => {
  try {
    const { title, content, age } = req.body || {};
    if (!title || !content || !age) {
      return res.status(400).json({
        success: false,
        message: "title, content and age are required",
      });
    }
    const newPost = await Post.create({ title, content, age });
    return res.status(201).json({
      success: true,
      message: "Post created successfully",
      post: newPost,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getPosts = async (req, res) => {
  const posts = await Post.find({});
  return res.status(200).json({
    success: true,
    message: "Posts fetched successfully",
    posts,
  });
};

const updatePost = async (req, res) => {
    try{
        const payload = req.body || {};

        if(Object.keys(payload).length === 0){
            return res.status(400).json({
                success: false,
                message: "Request body is empty",
            });
        }
        if(!req.params.id){
            return res.status(400).json({
                success: false,
                message: "Post id is required",
            });
        }
        if(!mongoose.Types.ObjectId.isValid(req.params.id)){
            return res.status(400).json({
                success: false,
                message: "Invalid post id",
            });
        }
        const post = await Post.findById(req.params.id);
        if(!post){
            return res.status(404).json({
                success: false,
                message: "Post not found",
            });
        }
        const updatedPost = await Post.findByIdAndUpdate(req.params.id, payload, {new: true}); 
        return res.status(200).json({
            success: true,
            message: "Post updated successfully",
            post: updatedPost,
        });
    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error",
        });
    }
}

const deletePost = async (req,res) =>{
    try{
        if(!req.params.id){
            return res.status(400).json({
                success: false,
                message: "Post id is required",
            });
        }
        const post = await Post.findById(req.params.id);
        if(!post){
            return res.status(404).json({
                success: false,
                message: "Post not found",
            });
        }
        await Post.findByIdAndDelete(req.params.id);
        return res.status(200).json({
            success: true,
            message: "Post deleted successfully",
        });
    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message || "Internal server error",
        });
    }
}

export { createPost, getPosts, updatePost,deletePost };
