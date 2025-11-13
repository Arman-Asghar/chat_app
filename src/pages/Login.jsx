import { Container, Form, Button, Card } from "react-bootstrap";

export default function Login() {
  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card className="p-4 shadow-sm" style={{ width: "25rem" }}>
        <h3 className="text-center mb-3 text-primary">Log in to Chat App</h3>
        <Form>
          <Form.Group className="mb-3">
            <Form.Control type="email" placeholder="Email address or phone number" />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control type="password" placeholder="Password" />
          </Form.Group>
          <Button variant="primary" type="submit" className="w-100 mb-3">
            Log In
          </Button>
          <div className="text-center">
            <a href="#" className="text-decoration-none">Forgotten password?</a>
          </div>
          <hr />
          <Button variant="success" className="w-100">
            Create new account
          </Button>
        </Form>
      </Card>
    </Container>
  );
}
