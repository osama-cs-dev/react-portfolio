
import { Container, ProgressBar } from 'react-bootstrap';

function Skills() {
  return (
    <section id="skills" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-4">Skills</h2>
        <p>HTML</p>
        <ProgressBar now={90} label="90%" />
        <p>CSS</p>
        <ProgressBar now={85} label="85%" />
        <p>JavaScript</p>
        <ProgressBar now={80} label="80%" />
      </Container>
    </section>
  );
}

export default Skills;
