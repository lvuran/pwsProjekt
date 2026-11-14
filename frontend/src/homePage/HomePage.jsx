import Header from "../header/Header"
import LoginPage from '../loginPage/LoginPage'
import RichTextEditor from '../components/RichTextEditor'
import { useState } from "react"
import Table from "../components/Table"

function HomePage(){
    const [query, setQuery] = useState('')
    const keys = ['title', 'content', 'category']
    const search=(data)=>{
        //return data.filter(post=>post.title.toLowerCase().includes(query) || post.content.toLowerCase().includes(query) || post.category.toLowerCase().includes(query))
        (post)=>keys.some(key=>post[key].toLowerCase().includes(query))
    }
    console.log(query)
    return(
        <>
            <Header></Header>
            <RichTextEditor></RichTextEditor>

            {/*<input type='text' placeholder='Search...' className='Search' onChange={e=>setQuery(e.target.value)}></input>
            <ul className="list">
                {posts.filter(post => post.title.toLowerCase().includes(query.toLowerCase())).map(post => (
                    <li key={post.id} className="list-item">{post.title}</li>
                ))}
            </ul>*/}

            <Table data={search(posts)}></Table>

        </>
    );
}

export default HomePage