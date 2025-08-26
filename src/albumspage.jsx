import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Card, Spinner, Form } from "react-bootstrap";

export default function Albums() {
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const { clientsid } = useParams();

    useEffect(() => {
        axios.get(`https://jsonplaceholder.typicode.com/albums?userId=${clientsid}`)
            .then(res => {
                setAlbums(res.data);
                setLoading(false);
            })
            .catch(error => {
                console.log("Error in Albums API", error);
                setLoading(false);
            });
    }, [clientsid]);

    // Filter albums by search
    const filteredAlbums = albums.filter(album =>
        album.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
            <Container className="py-5">

                {/* Header */}
                <div className="text-center mb-5">
                    <h1 className="fw-bold" style={{ color: "#0d6efd" }}>📀 Albums Collection</h1>
                    <p className="text-muted">All albums uploaded by this user</p>
                </div>

                {/* Search Bar */}
                <Row className="justify-content-center mb-4">
                    <Col xs={12} md={6}>
                        <Form.Control
                            type="text"
                            placeholder="🔍 Search albums..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="shadow-sm"
                        />
                    </Col>
                </Row>

                {/* Loader */}
                {loading ? (
                    <div className="d-flex justify-content-center py-5">
                        <Spinner animation="border" variant="primary" />
                    </div>
                ) : filteredAlbums.length === 0 ? (
                    <p className="text-center text-muted">No albums found.</p>
                ) : (
                    <Row className="g-4">
                        {filteredAlbums.map((album) => (
                            <Col key={album.id} xs={12} sm={6} md={4} lg={3}>
                                <Card
                                    className="h-100 border-0 shadow-sm rounded-4 hover-card"
                                    style={{ cursor: "pointer", transition: "all 0.3s ease" }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                                >
                                    <Card.Body>
                                        <Card.Title className="fw-bold text-primary">Album #{album.id}</Card.Title>
                                        <Card.Text className="text-secondary">{album.title}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                )}
            </Container>
        </div>
    );
}