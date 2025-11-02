import {
  X,
  Mail,
  Phone,
  Calendar,
  Building2,
  FileText,
  Download,
} from "lucide-react";
import { useState } from "react";
import {
  Modal,
  Button,
  Badge,
  ProgressBar,
  Row,
  Col,
  Card,
} from "react-bootstrap";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBuilding,
  FaCalendar,
  FaWindowClose,
} from "react-icons/fa";
import { Tabs, Tab } from "react-bootstrap";
// import Card from "../components/card";

export function ClientDetails({ client, projects, documents, onClose }) {
  const [key, setKey] = useState("overview");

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
  const getProjectStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "success";
      case "in-progress":
        return "info";
      case "review":
        return "info";
      case "planning":
        return "warning";
      default:
        return "secondary";
    }
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const clientProjects = projects.filter((p) => p.clientId === client.id);
  const clientDocuments = documents.filter((d) => d.clientId === client.id);

  return (
    <Modal
      show={true}
      onHide={onClose}
      centered
      dialogClassName="client-detail-modal"
      backdropClassName="blurred-backdrop"
    >
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="p-6 border-b flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="d-flex justify-content-between">
                <div className="profile-avatar bg-info text-white">
                  {getInitials(client.name)}
                </div>
                <FaWindowClose
                  className="text-secondary cursor-pointer"
                  onClick={onClose}
                  size={25}
                />
              </div>
              <div>
                <h2 className="mb-1">{client.name}</h2>
                <p className="text-gray-600 mb-2">{client.company}</p>
                <Badge
                  className={getStatusColor(client.status)}
                  variant="outline"
                >
                  {client.status}
                </Badge>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}></Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <Tabs
              defaultActiveKey="overview"
              activeKey={key}
              onSelect={(k) => setKey(k)}
              className="w-full"
            >
              <Tab eventKey="overview" title="Overview" className="p-4">
                {/* Contact Information */}
                <Card className="info-card shadow-sm mb-4">
                  <Card.Body>
                    <h4 className="fw-bold mb-4">Contact Information</h4>
                    <Row xs={1} md={2} className="g-4">
                      <Col>
                        <div className="d-flex align-items-start gap-3">
                          <FaEnvelope className="text-secondary fs-5 mt-1" />
                          <div>
                            <p className="text-muted mb-1">Email</p>
                            <p className="fw-medium mb-0">{client.email}</p>
                          </div>
                        </div>
                      </Col>
                      <Col>
                        <div className="d-flex align-items-start gap-3">
                          <FaPhone className="text-secondary fs-5 mt-1" />
                          <div>
                            <p className="text-muted mb-1">Phone</p>
                            <p className="fw-medium mb-0">{client.phone}</p>
                          </div>
                        </div>
                      </Col>
                      <Col>
                        <div className="d-flex align-items-start gap-3">
                          <FaBuilding className="text-secondary fs-5 mt-1" />
                          <div>
                            <p className="text-muted mb-1">Company</p>
                            <p className="fw-medium mb-0">{client.company}</p>
                          </div>
                        </div>
                      </Col>
                      <Col>
                        <div className="d-flex align-items-start gap-3">
                          <FaCalendar className="text-secondary fs-5 mt-1" />
                          <div>
                            <p className="text-muted mb-1">Client Since</p>
                            <p className="fw-medium mb-0">
                              {new Date(client.joinedDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>

                {/* Project Summary */}
                <Card className="summary-card shadow-sm mb-4">
                  <Card.Body>
                    <h4 className="fw-bold mb-4">Project Summary</h4>
                    <Row xs={1} md={3} className="g-3 text-center">
                      <Col>
                        <div className="summary-box bg-light p-4 rounded">
                          <p className="text-muted mb-1">Total Projects</p>
                          <h5 className="fw-bold">{client.totalProjects}</h5>
                        </div>
                      </Col>
                      <Col>
                        <div className="summary-box bg-primary bg-opacity-10 p-4 rounded">
                          <p className="text-muted mb-1">Active Projects</p>
                          <h5 className="text-primary fw-bold">
                            {client.activeProjects}
                          </h5>
                        </div>
                      </Col>
                      <Col>
                        <div className="summary-box bg-success bg-opacity-10 p-4 rounded">
                          <p className="text-muted mb-1">Completed</p>
                          <h5 className="text-success fw-bold">
                            {client.totalProjects - client.activeProjects}
                          </h5>
                        </div>
                      </Col>
                    </Row>
                  </Card.Body>
                </Card>

                {/* Recent Projects */}
                <Card className="recent-card shadow-sm">
                  <Card.Body>
                    <h4 className="fw-bold mb-4">Recent Projects</h4>
                    {clientProjects.slice(0, 3).map((project) => (
                      <div
                        key={project.id}
                        className="d-flex justify-content-between align-items-center p-3 rounded project-item"
                      >
                        <div>
                          <p className="mb-0 fw-medium">{project.name}</p>
                          <p className="text-muted mb-0 small">
                            {formatCurrency(project.budget)}
                          </p>
                        </div>
                        <Badge
                          bg={getProjectStatusColor(project.status)}
                          className="text-capitalize"
                        >
                          {project.status}
                        </Badge>
                      </div>
                    ))}

                    {clientProjects.length === 0 && (
                      <p className="text-center text-muted mt-3">
                        No recent projects found.
                      </p>
                    )}
                  </Card.Body>
                </Card>
              </Tab>

              <Tab eventKey="projects" title="Projects" className="">
                {clientProjects.map((project) => (
                  <div key={project.id} className="pt-3 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="mb-1">{project.name}</h3>
                        <p className="text-gray-600">{project.description}</p>
                      </div>
                      <Badge
                        // className={getProjectStatusColor(project.status)}
                        variant={getProjectStatusColor(project.status)}
                      >
                        {project.status}
                      </Badge>
                    </div>

                    <div className="d-flex flex-column">
                      <div>
                        <p className="text-gray-500">
                          Start Date :{" "}
                          {new Date(project.startDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500">
                          End Date:{" "}
                          {new Date(project.endDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500">
                          Budget: {formatCurrency(project.budget)}
                        </p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-gray-600">
                          Progress: {project.progress}%
                        </p>
                      </div>
                      <ProgressBar
                        striped
                        variant="success"
                        now={project.progress}
                        // label={`${project.progres}%`}
                        className="h-2"
                      />
                    </div>

                    {/* <Separator className="my-6" /> */}

                    <div className="team-section mt-5">
                      <h4 className="mb-4 fw-bold">Team Members</h4>

                      {/* Team Leader */}
                      <Card className="team-leader-card shadow-sm mb-4">
                        <Card.Body>
                          <Row className="align-items-center">
                            <Col xs="auto">
                              <div className="profile-avatar bg-primary text-white">
                                <FaUser size={18} />
                              </div>
                            </Col>

                            <Col>
                              <h5 className="mb-1">
                                {project.teamLeader.name}{" "}
                                <Badge bg="primary" pill>
                                  Team Leader
                                </Badge>
                              </h5>
                              <p className="text-muted mb-1">
                                {project.teamLeader.role}
                              </p>
                              <p className="text-secondary small">
                                {project.teamLeader.email}
                              </p>
                            </Col>
                          </Row>

                          <div className="mt-3 pt-2 border-top">
                            <small className="text-muted">Working on:</small>
                            <p className="mb-0 fw-medium">
                              {project.teamLeader.workingOn}
                            </p>
                          </div>
                        </Card.Body>
                      </Card>

                      {/* Team Members */}
                      <Row xs={1} md={2} lg={3} className="g-3">
                        {project.teamMembers.map((member) => (
                          <Col key={member.id}>
                            <Card className="team-member-card shadow-sm h-100">
                              <Card.Body>
                                <Row className="align-items-center">
                                  <Col xs="auto">
                                    <div className="profile-avatar bg-secondary text-white">
                                      {getInitials(member.name)}
                                    </div>
                                  </Col>

                                  <Col>
                                    <h6 className="mb-1">{member.name}</h6>
                                    <p className="text-muted mb-1 small">
                                      {member.role}
                                    </p>
                                    <p className="text-secondary small mb-0">
                                      {member.email}
                                    </p>
                                  </Col>
                                </Row>

                                <div className="mt-3 pt-2 border-top">
                                  <small className="text-muted">
                                    Working on:
                                  </small>
                                  <p className="mb-0 fw-medium">
                                    {member.workingOn}
                                  </p>
                                </div>
                              </Card.Body>
                            </Card>
                          </Col>
                        ))}
                      </Row>
                    </div>
                  </div>
                ))}

                {clientProjects.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    No projects found for this client
                  </div>
                )}
              </Tab>

              <Tab eventKey="documents" title="Documents" className="p-4">
                <div className="document-details">
                  <h3 className="mb-4 fw-bold">All Documents</h3>

                  {clientDocuments.length > 0 ? (
                    <Row xs={1} md={2} lg={3} className="g-4">
                      {clientDocuments.map((doc) => (
                        <Col key={doc.id}>
                          <Card className="document-card shadow-sm h-100">
                            <Card.Body className="d-flex flex-column justify-content-between">
                              <div className="d-flex align-items-start gap-3">
                                <div className="icon-wrapper bg-light text-secondary">
                                  <FileText size={28} />
                                </div>
                                <div className="flex-grow-1">
                                  <h6 className="mb-1 fw-semibold">
                                    {doc.name}
                                  </h6>
                                  <div className="small text-muted">
                                    {doc.type} • {doc.size} • Uploaded{" "}
                                    {new Date(
                                      doc.uploadedDate
                                    ).toLocaleDateString()}
                                  </div>
                                  <p className="text-secondary small mb-0 mt-1">
                                    Uploaded by {doc.uploadedBy}
                                  </p>
                                </div>
                              </div>

                              <div className="text-end mt-3">
                                <Button
                                  variant="outline-primary"
                                  size="sm"
                                  className="download-btn"
                                >
                                  <Download size={16} className="me-2" />
                                  Download
                                </Button>
                              </div>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                  ) : (
                    <div className="text-center py-5 text-muted">
                      <p>No documents found for this client.</p>
                    </div>
                  )}
                </div>
              </Tab>
            </Tabs>
          </div>
        </div>
      </div>
    </Modal>
  );
}
