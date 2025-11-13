import { Container, Form, Button, Card, Row, Col } from "react-bootstrap";

export default function Signup() {
  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card className="p-4 shadow-sm" style={{ width: "28rem" }}>
        <h3 className="text-center mb-3 text-primary">Create a new account</h3>
        <Form>
          <Row>
            <Col><Form.Control placeholder="First name" className="mb-2" /></Col>
            <Col><Form.Control placeholder="Surname" className="mb-2" /></Col>
          </Row>

          <Form.Label>Date of Birth</Form.Label>
          <Row>
            <Col><Form.Select><option>12</option></Form.Select></Col>
            <Col><Form.Select><option>Nov</option></Form.Select></Col>
            <Col><Form.Select><option>2025</option></Form.Select></Col>
          </Row>

          <Form.Label className="mt-3">Gender</Form.Label>
          <div className="d-flex gap-3">
            <Form.Check type="radio" label="Female" name="gender" />
            <Form.Check type="radio" label="Male" name="gender" />
            <Form.Check type="radio" label="Custom" name="gender" />
          </div>

          <Form.Control type="email" placeholder="Email address" className="mt-3" />
          <Form.Control type="password" placeholder="New password" className="mt-2" />

          <Button variant="success" className="w-100 mt-3">Sign Up</Button>
        </Form>
      </Card>
    </Container>
  );
}
