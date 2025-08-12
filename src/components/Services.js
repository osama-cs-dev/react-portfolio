import React from 'react';
import { Container, Row, Col, Card, Image } from 'react-bootstrap';

function Services() {
  return (
    <section id="services" className="py-5">
      <Container>
        <h2 className="text-center mb-4">Services</h2>
        <Row>
          <Col xs={12} md={4} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <Card.Title>Web Development</Card.Title>
                <Card.Text>Building responsive and modern websites.</Card.Text>
                <Image 
                  src={`${process.env.PUBLIC_URL}/images/web-dev.jpg`} 
                  alt="Web Development" 
                  fluid 
                  rounded 
                  className="mt-3"
                  style={{ maxHeight: '200px', objectFit: 'cover' }}
                />
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={4} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <Card.Title>Backend Development</Card.Title>
                <Card.Text>Creating secure and scalable APIs.</Card.Text>
                <Image 
                  src={`${process.env.PUBLIC_URL}/images/back-dev.jpg`} 
                  alt="Backend Development" 
                  fluid 
                  rounded 
                  className="mt-3"
                  style={{ maxHeight: '200px', objectFit: 'cover' }}
                />
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={4} className="mb-4">
            <Card className="h-100 text-center">
              <Card.Body>
                <Card.Title>UI/UX Design</Card.Title>
                <Card.Text>Designing attractive and user-friendly interfaces.</Card.Text>
                <Image 
                  src={`${process.env.PUBLIC_URL}/images/UI-UX.jpg`} 
                  alt="UI/UX Design" 
                  fluid 
                  rounded 
                  className="mt-3"
                  style={{ maxHeight: '200px', objectFit: 'cover' }}
                />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Services;
