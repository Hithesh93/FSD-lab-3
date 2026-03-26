import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';

const Hero = () => {
  return (
    <section id="home" className="py-5 text-center bg-white">
      <Container className="py-5 my-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Badge bg="primary" className="mb-3 px-3 py-2 text-uppercase fs-6 rounded-pill">
              Available For Hire
            </Badge>
            <h1 className="display-4 fw-bold mb-3">
              Creative Developer<br />Building Scalable<br />Apps
            </h1>
            <p className="lead text-muted mb-4 fs-5">
              Specializing in modern JavaScript frameworks like React and Vite to create seamless user experiences and robust backend integrations.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Button variant="primary" size="lg" className="px-4 fw-bold rounded-3">
                View Projects
              </Button>
              <Button variant="outline-dark" size="lg" className="px-4 fw-bold rounded-3">
                Contact Me
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
      <hr className="mt-5 mb-0" style={{ opacity: 0.1 }} />
    </section>
  );
};

export default Hero;
