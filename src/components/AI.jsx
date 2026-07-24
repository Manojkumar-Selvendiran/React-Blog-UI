// import React from 'react'
import BlogCard from "./BlogCard"
import blogs from "../data/blogsData"

const AI = () => {

  const filteredBlogs =  blogs.filter( (blog) => (blog.domain === "AI"))

  return (
    <div className="blog-all">
      {
        filteredBlogs.map( (blog) => (
        <BlogCard key={blog.id} blog = {blog}/>
        ))
      }
      
    </div>
  )
}

export default AI
