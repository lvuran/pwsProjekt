import { Link } from 'react-router-dom'
import { stripHtml } from '../utils/html'
import { types } from '../utils/types'

const PREVIEW_LENGTH = 100

const Table = ({ data }) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>Mjesto</th>
                    <th>Opis</th>
                    <th>Tip</th>
                </tr>
            </thead>
            <tbody>
                {data.map(post => {
                    const text = stripHtml(post.description)
                    const preview = text.length > PREVIEW_LENGTH
                        ? text.slice(0, PREVIEW_LENGTH) + '...'
                        : text
                    return (
                        <tr key={post.id}>
                            <td><Link to={`/posts/${post.id}`}>{post.place}</Link></td>
                            <td>{preview}</td>
                            <td>{types[post.type] || post.type}</td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
    )
}

export default Table