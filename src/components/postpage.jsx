import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, Table, Button } from "react-bootstrap";

export default function Posts() {
    const [posts, setPosts] = useState([]);
    const { clientsId } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        axios(`https://jsonplaceholder.typicode.com/posts?clientId=${clientsId}`)
            .then((res) => setPosts(res.data))
            .catch((error) => console.log("Error in Post API", error));
    }, [clientsId]);

    const handleClick = (postId) => {
        navigate(`/commentpage/${postId}`);
    };

    return (
        <div className="p-4">
            <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                <Card.Header className="bg-gradient text-white text-center py-3 fs-4 fw-bold">
                    📝 Client {clientsId} - Post List
                </Card.Header>

                <Card.Body className="p-0">
                    <Table responsive hover borderless className="align-middle stylish-table mb-0">
                        <thead>
                            <tr>
                                <th style={{ width: "25%" }}>Title</th>
                                <th style={{ width: "55%" }}>Body</th>
                                <th style={{ width: "20%" }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {posts.map((post) => (
                                <tr key={post.id}>
                                    <td className="fw-semibold">{post.title}</td>
                                    <td className="text-muted">{post.body}</td>
                                    <td>
                                        <Button
                                            variant="info"
                                            size="sm"
                                            className="rounded-pill shadow-sm px-3"
                                            onClick={() => handleClick(post.id)}
                                        >
                                            💬 View Comments
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card.Body>
            </Card>

            {/* Custom Styles */}
            <style>{`
        .bg-gradient {
          font-size: 1.8rem;
        color: #2C3E50;
        letter-spacing: 1px;
        }
        .stylish-table thead {
          background-color: #f8f9fa;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .stylish-table th, .stylish-table td {
          padding: 16px 20px;
          vertical-align: middle;
        }
        .stylish-table tbody tr:hover {
          background-color: #f1f3f5 !important;
          transition: all 0.2s ease-in-out;
          cursor: pointer;
        }
        .btn-info {
          background: linear-gradient(90deg, #36D1DC, #5B86E5);
          border: none;
        }
        .btn-info:hover {
          background: linear-gradient(90deg, #5B86E5, #36D1DC);
          transform: scale(1.05);
        }
      `}</style>
        </div>
    );
}