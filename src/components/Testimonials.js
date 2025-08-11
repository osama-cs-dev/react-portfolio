
import { Container } from 'react-bootstrap';

function Testimonials() {
  return (
    <section id="testimonials" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-4">Testimonials</h2>
        
        <blockquote className="blockquote">
          <p>"Osama demonstrated excellent commitment and quickly mastered full-stack development skills during the 6-month training at StackSoft."</p>
          <footer className="blockquote-footer">Training Instructor, StackSoft</footer>
        </blockquote>
        
        <blockquote className="blockquote mt-4">
          <p>"He consistently delivered high-quality projects and showed great teamwork and problem-solving abilities."</p>
          <footer className="blockquote-footer">Team Lead, StackSoft Projects</footer>
        </blockquote>
        
      </Container>
    </section>
  );
}

export default Testimonials;
