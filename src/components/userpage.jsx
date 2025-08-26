import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Table, Button } from "react-bootstrap"
import { FaClipboardList, FaRegFileAlt } from "react-icons/fa"

export default function UserInfo() {
    const [client, setClient] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then(response => setClient(response.data))
            .catch(error => console.log("Error in API", error))
    }, [])

    const handleClick = (clientsid) => {
        navigate(`dotolist/${clientsid}`)
    }
    const handleClicks = (clientsid) => {
        navigate(`postpage/${clientsid}`)
    }
    const handleClickAlbums = (clientsid) => {
        navigate(`albumspage/${clientsid}`)
    }

    return (
        <div className="p-4">
            <h2 className="text-center fw-bold mb-4 table-title">
                User Information
            </h2>

            <div className="table-wrapper shadow rounded-4">
                <Table responsive bordered hover className="align-middle mb-0 professional-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Company</th>
                            <th>Address</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {client.map((clients) => (
                            <tr key={clients.id}>
                                <td><strong>{clients.id}</strong></td>
                                <td>{clients.name}</td>
                                <td>{clients.company.name}</td>
                                <td>{clients.address.street}, {clients.address.city}</td>
                                <td>
                                    <div className="d-flex gap-2 justify-content-center">
                                        <Button
                                            size="sm"
                                            className="btn-todo px-3 rounded-pill"
                                            onClick={() => handleClick(clients.id)}
                                        >
                                            <FaClipboardList className="me-1" /> Todos
                                        </Button>
                                        <Button
                                            size="sm"
                                            className="btn-post px-3 rounded-pill"
                                            onClick={() => handleClicks(clients.id)}
                                        >
                                            <FaRegFileAlt className="me-1" /> Posts
                                        </Button>
                                        <Button
                                            size="sm"
                                            className="btn-post px-3 rounded-pill"
                                            onClick={() => handleClickAlbums(clients.id)}
                                        >
                                            <FaRegFileAlt className="me-1" /> Albums
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>

            {/* Extra styling */}
            <style>{`
    .table-wrapper {
        background: #fff;
        padding: 20px;
    }
    .professional-table thead {
        background-color: #2C3E50; /* Dark Slate */
        color: #ECF0F1;
        font-size: 1rem;
        text-align: center;
    }
    .professional-table thead th {
        padding: 16px 20px;   /* header row padding */
    }
    .professional-table tbody td {
        text-align: center;
        padding: 14px 20px;   /* body row padding */
        vertical-align: left;
    }
    .professional-table tbody tr:nth-child(even) {
        background-color: #f9f9f9; /* Zebra striping */
    }
    .professional-table tbody tr:hover {
        background-color: #ECF0F1 !important; /* Soft hover */
    }
    .table-title {
        font-size: 1.8rem;
        color: #2C3E50;
        letter-spacing: 1px;
    }
    /* Custom Buttons */
    .btn-todo {
        background-color: #16A085;
        border: none;
        color: white;
        transition: 0.3s ease;
    }
    .btn-todo:hover {
        background-color: #138d75;
    }
    .btn-post {
        background-color: #2980B9;
        border: none;
        color: white;
        transition: 0.3s ease;
    }
    .btn-post:hover {
        background-color: #21618c;
    }
`}</style>
        </div>
    )
}