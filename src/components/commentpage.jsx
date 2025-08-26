import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Container, Table, Card } from "react-bootstrap"

export default function Comment() {
    const [comment, setComment] = useState([])
    const { postsid } = useParams();

    useEffect(() => {
        axios(`https://jsonplaceholder.typicode.com/comments?postId=${postsid}`)
            .then(res => setComment(res.data))
            .catch(err => console.log("Error in Comment API", err))
    }, [postsId])

    return (
        <Container className="mt-4">
            <Card className="shadow-lg border-0 rounded-3">
                <Card.Body>
                    <h2 className="text-center mb-4 text-primary">💬 Comment List</h2>

                    <Table striped bordered hover responsive variant="light">
                        <thead className="table-dark text-center">
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Comment</th>
                            </tr>
                        </thead>
                        <tbody>
                            {comment.map((comments) => (
                                <tr key={comments.id}>
                                    <td>{comments.name}</td>
                                    <td className="text-info">{comments.email}</td>
                                    <td>{comments.body}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>
        </Container>
    )
}