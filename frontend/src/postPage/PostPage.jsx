import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import DOMPurify from 'dompurify'
import 'bootstrap/dist/css/bootstrap.min.css'
import Header from '../header/Header'
import './PostPage.css'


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


      <div className="container mt-4 mb-4">
        <Link to="/homePage">Back</Link>
        <h2 className="mt-3">{post.place}</h2>
        <p className="text-muted">{post.type}</p>

        <div
          className="post-content"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(post.description) }}
        />
      </div>
    </>
  )
}

export default PostPage