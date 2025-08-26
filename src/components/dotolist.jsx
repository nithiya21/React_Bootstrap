import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Table, Badge } from "react-bootstrap";

export default function DoToList() {
    const [todos, setTodos] = useState([]);
    const { clientsId } = useParams();

    useEffect(() => {
        axios
            .get(`https://jsonplaceholder.typicode.com/todos?clientId=${clientsId}`)
            .then((response) => setTodos(response.data))
            .catch((error) => {
                console.log("Error in API", error);
            });
    }, [clientsId]);

    return (
        <div className="p-4">
            <Card className="shadow-lg border-0 rounded-4 overflow-hidden">
                <Card.Header className="bg-gradient text-white text-center py-3 fs-4 fw-bold">
                    📋 Client {clientsId} - ToDo List
                </Card.Header>

                <Card.Body className="p-0">
                    <Table responsive hover borderless className="align-middle stylish-table mb-0">
                        <thead>
                            <tr>
                                <th style={{ width: "10%" }}>ID </th>
                                <th style={{ width: "70%" }}>Task Title</th>
                                <th style={{ width: "20%" }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {todos.map((todo, index) => (
                                <tr key={todo.id}>
                                    <td className="fw-bold text-secondary">{index + 1}</td>
                                    <td className="text-start">{todo.title}</td>
                                    <td>
                                        {todo.completed ? (
                                            <Badge bg="success" className="px-3 py-2 rounded-pill">
                                                ✅ Completed
                                            </Badge>
                                        ) : (
                                            <Badge bg="danger" className="px-3 py-2 rounded-pill">
                                                ⏳ Pending
                                            </Badge>
                                        )}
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
        //   background: linear-gradient(90deg, #2C3E50, #4CA1AF);
        font-size: 1.8rem;
        color: #2C3E50;
        letter-spacing: 1px;
        }
        .stylish-table thead {
          background-color: #f8f9fa;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          background-color: #2C3E50; /* Dark Slate */
        color: #ECF0F1;
        font-size: 1rem;
        text-align: center;
        }
        .stylish-table th, .stylish-table td {
          padding: 14px 20px;
          vertical-align: middle;
        }
        .stylish-table tbody tr:hover {
          background-color: #f1f3f5 !important;
          transition: all 0.2s ease-in-out;
          cursor: pointer;
        }
      `}</style>
        </div>
    );
}
