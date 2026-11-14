import React from "react";

const Table = ({data}) => {
    return(
        <table>
            <tbody>
                <tr>
                    <th>Title</th>
                    <th>Content</th>
                    <th>Category</th>
                </tr>
                {data.map(post => (
                    <tr key={post.id}>
                        <td>{post.title}</td>
                        <td>{post.content}</td>
                        <td>{post.category}</td>    
                    </tr>
                ))}
                
            </tbody>
        </table>
    )
}

export default Table