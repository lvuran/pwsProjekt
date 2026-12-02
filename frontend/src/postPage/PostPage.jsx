import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import DOMPurify from 'dompurify'
import 'bootstrap/dist/css/bootstrap.min.css'
import Header from '../header/Header'
import './PostPage.css'
import { types } from "../utils/types"


function PostPage() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`http://localhost:8081/report/${id}`, { withCredentials: true })
        setPost(res.data)
      } catch (e) {
        console.error('Error: ', e)
        setError('Could not load the post')
      }
    }
    fetchPost()
  }, [id])

  if (error) return <><Header /><div className="container mt-4 text-danger">{error}</div></>
  if (!post) return <><Header /><div className="container mt-4">Loading...</div></>

  return (
    <>
      <Header />


      <div className="container tekst">
        <Link to="/homePage" className='back-link'>← Povratak</Link>
        <br></br>
        <br></br>
        <div className='post'>
          <h5 className="post-type">{types.find(t => t.value === post.type)?.label ?? c}</h5>
          <p className="naslov">{post.address}, {post.place}</p>
    
          <div
            className="post-content"
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.description) }}
          />

          {post.posted && <p className="text-muted">{new Date(post.posted).toLocaleString("hr-HR")}</p>}
        </div>
      </div>
        
    </>
  )
}

export default PostPage