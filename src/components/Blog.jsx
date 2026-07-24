// import React from 'react'

import Header from "./Header"
import { useParams } from "react-router-dom"
import blogs from "../data/blogsData";

const Blog = () => {

  const { id } =   useParams();

  const blog =  blogs.find( (blog) => (blog.id === Number(id)));

  return (
    <>
      <Header />
      <div className="blog-outer-content">
        <h1>{blog.title}</h1>
        <div className="blog-inner-content">
          <img src={blog.img} alt="" />
          <div className="blog-inner-content-text">
            <p>{blog.domain}</p>
            <p>21 July 2026</p>
            <p>{blog.content}</p>
            <button>Read More</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Blog
