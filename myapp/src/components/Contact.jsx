import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Contact = () => {
  return (
    <section id="contact" className="py-5 bg-white">
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <Card className="border shadow-sm rounded-4 p-4 p-md-5">
              <div className="text-center mb-4">
                <h2 className="fw-bold fs-3">Get In Touch</h2>
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>Have a project in mind? Let's talk.</p>
              </div>
              <Form>
                <Form.Group className="mb-3" controlId="formFullName">
                  <Form.Label className="fw-semibold text-muted" style={{ fontSize: '0.85rem' }}>Full Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" className="py-2" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formEmailAddress">
                  <Form.Label className="fw-semibold text-muted" style={{ fontSize: '0.85rem' }}>Email Address</Form.Label>
                  <Form.Control type="email" placeholder="name@example.com" className="py-2" />
                </Form.Group>

                <Form.Group className="mb-4" controlId="formMessage">
                  <Form.Label className="fw-semibold text-muted" style={{ fontSize: '0.85rem' }}>Your Message</Form.Label>
                  <Form.Control as="textarea" rows={4} placeholder="How can I help you?" className="py-2" style={{ resize: 'none' }} />
                </Form.Group>

                <Button variant="primary" type="submit" className="w-100 py-2 fw-bold text-uppercase fs-6">
                  Send Message
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
