import Header from "../header/Header"
import LoginPage from '../loginPage/LoginPage'
import RichTextEditor from '../components/RichTextEditor'
import { useEffect, useMemo, useState } from "react"
import Table from "../components/Table"
import Pagination from "../components/Pagination"
import { stripHtml } from "../utils/html"
import './HomePage.css'
import axios from "axios"
import { types } from "../utils/types"


const PAGE_SIZE = 10
const SEARCH_KEYS = ['type', 'description', 'place']

function HomePage(){
    const [query, setQuery] = useState('')
    

    const [category, setCategory] = useState('all')

    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    


    const filteredPosts = useMemo(() => {
        const q = query.trim().toLowerCase()

        return posts.filter(post => {
            const matchesCategory = category === 'all' || post.type === category
            const matchesQuery =
                q === '' ||
                SEARCH_KEYS.some(key => {
                 const value = key === 'description'
                    ? stripHtml(post.description)
                    : post[key];

                return (value ?? '')
                    .toString()
                    .toLowerCase()
                    .includes(q);
            });
                
            return matchesCategory && matchesQuery
        })
    }, [posts, query, category])


    const [page, setPage] = useState(1)
    const totalPages = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE))

    const pagedPosts = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE
    return filteredPosts.slice(start, start + PAGE_SIZE)
}, [filteredPosts, page])



    useEffect(() => {
        const loadPosts = async () => {
            try {
                const res = await axios.get("http://localhost:8081/report/all", { withCredentials: true })  //dohvat svih prijava
                setPosts(res.data)
            } catch (e) {
                console.error("Error: ", e)
                setError("Could not load posts")
            } finally {
                setLoading(false)
            }
        }
        loadPosts()
    }, [])

    const categories = useMemo(
        () => [...new Set(posts.map(p => p.type).filter(Boolean))],
        [posts]
    )


    {/*const search=(data)=>{
        //return data.filter(post=>post.title.toLowerCase().includes(query) || post.content.toLowerCase().includes(query) || post.category.toLowerCase().includes(query))
        (post)=>keys.some(key=>post[key].toLowerCase().includes(query))
    }*/}

    





    return(
        <>
            <Header />
            <div className="container" id="homePageContainer">
                <div className="row">
                    <div className="col-md-9 mb-3">
                        <input type='text' placeholder='Search...' className='Search' value={query}onChange={e=>{setQuery(e.target.value); setPage(1)}}></input>
                    </div>

                    <div className="col-md-3 mb-3">
                        <select value={category} onChange={e =>{setCategory(e.target.value); setPage(1)}}>
                            <option value="all" className="Filter">Sve kategorije</option>
                            {categories.map(c => (
                                <option key={c} value={c}>{types.find(t => t.value === c)?.label ?? c}</option>
                            ))}
                        </select>
                    </div>

                    
                    
                </div>


                
                {/*<ul className="list">
                    {posts.filter(post => post.title.toLowerCase().includes(query.toLowerCase())).map(post => (
                        <li key={post.id} className="list-item">{post.title}</li>
                    ))}
                </ul>*/}

                <Table data={pagedPosts} />
                <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />


                <div className="row">
                    <div className="col-md-12 text-center">
                        Ova stranica nudi Vam usluge pregleda prijavljenih katastrofa, prijave vlastitih katastrofa, te pregled svih obavijesti. Za prijavu vlastitih katastrofa i pregled obavijesti potrebno je imati korisnički račun. Ukoliko ga nemate, možete se registrirati ili prijaviti katastrofu bez profila.
                        Kao prijavljeni korisnik imate mogućnost uređivanja i brisanja vlastitih prijava, te traženje humanitarne pomoći od odobrenih organizacija.
                        U navigaciji na vrhu ili na lijevoj strani ekrana možete pronaći linkove za kretanje po web aplikaciji.
                    </div>
                </div>

            </div>

        </>
    );
}

export default HomePage