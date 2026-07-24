// import React from 'react'

import blogs from "../data/blogsData"
import BlogCard from "./BlogCard"

const All = () => {
  return (
    <div className="blog-all">

      {
        blogs.map((blog) =>(
          <BlogCard key={blog.id} blog = {blog}/>
        ))
      }

    </div>
    
  )
}

export default All
