import { Container, Row, Col, Image } from 'react-bootstrap';

function Education() {
  return (
<section id="education" className="py-5 bg-light">
          <Container>
        <h2 className="text-center mb-4">Education</h2>
        <Row className="align-items-center">
          <Col xs={12} md={7}>
            <pre style={{ whiteSpace: 'pre-wrap', fontSize: '1rem', lineHeight: '1.5' }}>
Bachelor's in Computer Science – ANU University
Graduated with a Very Good GPA (above 3.5/4.0)
Acquired strong foundational knowledge in software development,
algorithms, and data structures.
Completed several projects and internships related to programming and system design.
            </pre>
          </Col>
          <Col xs={12} md={5} className="text-center">
            <Image 
              src="/images/me.jpg" 
              alt="Education" 
              fluid 
              rounded 
              style={{ maxHeight: '300px', objectFit: 'cover' }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Education;
