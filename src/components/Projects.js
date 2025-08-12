import { Container, Card, Row, Col, Button, Image } from 'react-bootstrap';

function Projects() {
  return (
    <section id="projects" className="py-5">
      <Container>
        <h2 className="text-center mb-4">Projects</h2>
        <Row className="align-items-center justify-content-center">
          <Col xs={12} md={6} className="mb-3">
            <Card className="h-100">
              <Card.Body className="d-flex flex-column">
                <Card.Title>Electric Cars Info & Charging Stations</Card.Title>
                <Card.Text>
                  A web application providing detailed specifications about electric cars and nearby charging stations to help users make informed decisions.
                </Card.Text>
                <ul>
                  <li>View electric car specifications (range, battery, price, etc.).</li>
                  <li>Find nearest charging stations with location details.</li>
                  <li>Compare different electric car models.</li>
                </ul>
                <div className="mt-auto">
                  <Button 
                    variant="primary" 
                    href="https://github.com/osama-cs-dev/Electric_Car" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    View on GitHub
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col xs={12} md={6} className="mb-3 d-flex align-items-center justify-content-center">
            <Image
              src={`${process.env.PUBLIC_URL}/images/project.png`}
              alt="Electric Cars Project Screenshot"
              fluid
              rounded
              style={{ 
                maxHeight: '350px', 
                width: '100%', 
                objectFit: 'cover' 
              }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Projects;
