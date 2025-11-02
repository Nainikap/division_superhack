"use client";

import "./styles/global.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { ClientDetails } from "./modals/clientDetailsModal";
import { useEffect, useState, useRef } from "react";
import {
  Container,
  Row,
  Col,
  Accordion,
  Form,
  Button,
  Badge,
  InputGroup,
} from "react-bootstrap";
import {
  Search,
  Plus,
  Filter,
  Users,
  FolderKanban,
  FileText,
} from "lucide-react";

import Card from "./components/card";
import { FaUser } from "react-icons/fa";
import { mockClients, mockProjects, mockDocuments } from "./data/mockData";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClient, setSelectedClient] = useState(null);

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "success";
      case "pending":
        return "warning";
      case "completed":
        return "primary";
      default:
        return "primary";
    }
  };

  const filteredClients = mockClients.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase());

    // const matchesStatus =
    //   statusFilter === "all" || client.status === statusFilter;
    // && matchesStatus
    return matchesSearch;
    debugger;
  });
  return (
    <div style={{ padding: "2rem" }}>
      <div className="d-flex align-items-end justify-content-between topBar">
        <div className="mt-3 title">
          <h1>Client Management System</h1>
          <p style={{ color: "gray" }}>
            Manage your clients, projects, and team assignments
          </p>
        </div>
        {/* <div className="sub-title">c</div> */}
        <Button
          variant="dark"
          style={{
            width: "10rem",
            height: "3rem",
          }}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Client
        </Button>
      </div>
      <div className="d-flex basic-info">
        <Card type={"user"} title={"Total Clients"} count={13}></Card>
        <Card type={"user"} title={"Active Clients"} count={6}></Card>
        <Card type={"project"} title={"Total Projects"} count={8}></Card>
        <Card type={"project"} title={"Active Projects"} count={11}></Card>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="rounded bg-light m-2 align-items-center searchSpace">
          <div className=" p-3 search-bar">
            <InputGroup className="mb-3">
              <Form.Control
                placeholder="Search  clients by name, company, or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button variant="outline-secondary">Search</Button>
            </InputGroup>
          </div>
        </div>
        <div className="d-flex m-3 bg-light mt-5 justify-content-center align-items-center table-box">
          <table className="client-table" style={{ width: "95%" }}>
            <thead className="pb-2">
              <tr className="my-5 align-middle text-center">
                <th>Client</th>
                <th>Company</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Total Projects</th>
                <th>Active Projects</th>
                <th>Joined Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client) => (
                <tr
                  key={client.id}
                  className="my-5 align-items-center text-center "
                  onClick={() => setSelectedClient(client)}
                >
                  <td style={{ verticalAlign: "middle" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",

                        gap: "8px",
                      }}
                    >
                      <div
                        style={{
                          backgroundColor: "rgba(96, 96, 90, 0.16)",
                          borderRadius: "50%",
                          padding: "6px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <FaUser size={16} />
                      </div>
                      <span style={{ fontWeight: "500" }}>{client.name}</span>
                    </div>
                  </td>

                  <td>{client.company}</td>
                  <td>
                    <div>
                      <p className="text-gray-900">{client.email}</p>
                      <p className="text-gray-500">{client.phone}</p>
                    </div>
                  </td>
                  <td>
                    <Badge
                      className="bg-opacity-50 text-dark"
                      bg={getStatusColor(client.status)}
                      size={25}
                    >
                      {client.status}
                    </Badge>
                  </td>
                  <td>{client.totalProjects}</td>
                  <td>
                    <span className="text-blue-600" style={{ color: "blue" }}>
                      {client.activeProjects}
                    </span>
                  </td>
                  <td>{new Date(client.joinedDate).toLocaleDateString()}</td>
                  <td>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        // e.stopPropagation();
                        setSelectedClient(client);
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#58525269")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "")
                      }
                    >
                      View Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {selectedClient && (
            <ClientDetails
              client={selectedClient}
              projects={mockProjects}
              documents={mockDocuments}
              onClose={() => setSelectedClient(null)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
