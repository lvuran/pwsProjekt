import { Link } from 'react-router-dom'
import { stripHtml } from '../utils/html'
import { types } from '../utils/types'
import './Table.css'

const PREVIEW_LENGTH = 200

const Table = ({ data }) => {
    if (data.length === 0) {
        return <p className="post-empty">Nema objava.</p>
    }

    return (
        <div className="post-list">
            {data.map(post => {
                const text = stripHtml(post.description)
                const preview = text.length > PREVIEW_LENGTH
                    ? text.slice(0, PREVIEW_LENGTH) + '...'
                    : text

                return (
                    <article className="post-card" key={post.id}>
                        <div className="post-meta">
                            <span className="post-type">{types.find(t => t.value === post.type)?.label ?? post.type}</span>
                            {post.posted && (
                                <span className="post-date">
                                    {new Date(post.posted).toLocaleDateString('hr-HR')}
                                </span>
                            )}
                        </div>

                        <h3 className="post-title">
                            {post.place}
                        </h3>

                        <p className="post-preview">{preview}</p>

                        <Link to={`/posts/${post.id}`} className="post-more">
                            Pročitajte više →
                        </Link>
                    </article>
                )
            })}
        </div>
    )
}

export default Table