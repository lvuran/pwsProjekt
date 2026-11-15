import Header from "../header/Header"
import LoginPage from '../loginPage/LoginPage'
import RichTextEditor from '../components/RichTextEditor'
import { useEffect, useMemo, useState } from "react"
import Table from "../components/Table"

const PAGE_SIZE = 10 

function HomePage(){
    const [query, setQuery] = useState('')
    const keys = ['title', 'content', 'category']

    const [category, setCategory] = useState('all')

    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const [page, setPage] = useState(1)
    const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE))

    const pagedPosts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE
    return filteredPosts.slice(start, start + PAGE_SIZE)
}, [filteredPosts, page])



    useEffect(() => {
        fetchPosts()
            .then(setPosts)
            .catch(err => setError(err.message))
            .finally(() => setLoading(false))
    }, [])

    const categories = useMemo(
        () => [...new Set(posts.map(p => p.category).filter(Boolean))],
        [posts]
    )


    {/*const search=(data)=>{
        //return data.filter(post=>post.title.toLowerCase().includes(query) || post.content.toLowerCase().includes(query) || post.category.toLowerCase().includes(query))
        (post)=>keys.some(key=>post[key].toLowerCase().includes(query))
    }*/}

    const filteredPosts = useMemo(() => {
        const q = query.trim().toLowerCase()

        return posts.filter(post => {
            const matchesCategory = category === 'all' || post.category === category
            const matchesQuery =
                q === '' ||
                SEARCH_KEYS.some(key => (post[key] ?? '').toString().toLowerCase().includes(q))
            return matchesCategory && matchesQuery
        })
    }, [posts, query, category])





    return(
        <>
            <Header></Header>
            <RichTextEditor></RichTextEditor>

            <input type='text' placeholder='Search...' className='Search' value={query}onChange={e=>{setQuery(e.target.value); setPage(1)}}></input>
            <select value={category} onChange={e =>{setCategory(e.target.value); setPage(1)}}>
                <option value="all">All categories</option>
                {categories.map(c => (
                    <option key={c.id} value={c}>{c}</option>
                ))}
            </select>
            {/*<ul className="list">
                {posts.filter(post => post.title.toLowerCase().includes(query.toLowerCase())).map(post => (
                    <li key={post.id} className="list-item">{post.title}</li>
                ))}
            </ul>*/}

            <Table data={pagedPosts} />
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

        </>
    );
}

export default HomePage