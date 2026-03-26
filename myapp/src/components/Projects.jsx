import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';

const projects = [
    {
        id: 1,
        title: 'E-Commerce Platform',
        description: 'A full-featured store with payment gateway integration and real-time inventory.',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&h=200&q=80',
        tags: ['React', 'Bootstrap', 'Node.js']
    },
    {
        id: 2,
        title: 'Task Management Tool',
        description: 'A productivity app featuring drag-and-drop tasks and team collaboration suites.',
        image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=400&h=200&q=80',
        tags: ['Vite', 'Firebase', 'Tailwind']
    },
    {
        id: 3,
        title: 'Weather Dashboard',
        description: 'Visualizing real-time weather data with dynamic charts and geolocation support.',
        image: 'https://images.unsplash.com/photo-1501691223387-dd0500403074?auto=format&fit=crop&w=400&h=200&q=80',
        tags: ['JavaScript', 'API', 'Chart.js']
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-5 bg-white">
            <Container className="py-5">
                <div className="text-center mb-5">
                    <h2 className="fw-bold">My Recent Work</h2>
                    <p className="text-muted">A showcase of technical skills and creative solutions.</p>
                </div>
                <Row className="g-4">
                    {projects.map((project) => (
                        <Col md={4} key={project.id}>
                            <Card className="h-100 border-0 shadow-sm rounded-3 overflow-hidden">
                                <Card.Img variant="top" src={project.image} alt={project.title} style={{ height: '200px', objectFit: 'cover' }} />
                                <Card.Body className="p-4">
                                    <div className="mb-3">
                                        {project.tags.map((tag, index) => (
                                            <Badge bg="light" text="dark" className="me-2 mb-2 border fw-normal" key={index}>
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>
                                    <Card.Title className="fw-bold">{project.title}</Card.Title>
                                    <Card.Text className="text-muted" style={{ fontSize: '0.9rem' }}>
                                        {project.description}
                                    </Card.Text>
                                    <a href="#" className="text-primary text-decoration-none fw-semibold" style={{ fontSize: '0.9rem' }}>
                                        View Project Details &rarr;
                                    </a>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
            <hr className="mt-5 mb-0" style={{ opacity: 0.1 }} />
        </section>
    );
};

export default Projects;
