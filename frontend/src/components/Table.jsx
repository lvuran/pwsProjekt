import { Link } from 'react-router-dom'
import { stripHtml } from '../utils/html'

const PREVIEW_LENGTH = 100

const Table = ({ data }) => {
    return (
        <table>
            <tbody>
                <tr>
                    <th>Title</th>
                    <th>Content</th>
                    <th>Category</th>
                </tr>
                {data.map(post => {
                    const text = stripHtml(post.content)
                    const preview = text.length > PREVIEW_LENGTH
                        ? text.slice(0, PREVIEW_LENGTH) + '...'
                        : text
                    return (
                        <tr key={post.id}>
                            <td><Link to={`/posts/${post.id}`}>{post.title}</Link></td>
                            <td>{preview}</td>
                            <td>{post.category}</td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
    )
}

export default Table