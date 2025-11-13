import { Container, Row, Col, ListGroup, Form, Button } from "react-bootstrap";

export default function Chat() {
  return (
    <Container fluid className="mt-3">
      <Row>
        {/* Sidebar */}
        <Col md={3} className="border-end bg-light vh-100">
          <h5 className="p-3 border-bottom">Friends</h5>
          <ListGroup variant="flush">
            <ListGroup.Item action>John Driscoll</ListGroup.Item>
            <ListGroup.Item action>Clarice Hewitt</ListGroup.Item>
            <ListGroup.Item action>Richard Farley</ListGroup.Item>
            <ListGroup.Item action>Susanna Harrington</ListGroup.Item>
          </ListGroup>
        </Col>

        {/* Chat area */}
        <Col md={9} className="d-flex flex-column vh-80">
          <div className="flex-grow-1 p-3 overflow-auto bg-white">
            <div className="d-flex flex-column align-items-start mb-3">
              <div className="p-2 bg-light rounded">hey are you coming?</div>
              <small className="text-muted">2 days ago</small>
            </div>

            <div className="d-flex flex-column align-items-start mb-3">
              <div className="p-2 bg-light rounded">waiting for you...</div>
              <small className="text-muted">2 days ago</small>
            </div>

            <div className="d-flex flex-column align-items-end mb-3">
              <div className="p-2 bg-primary text-white rounded">on my way</div>
              <small className="text-muted">2 days ago</small>
            </div>
          </div>

          {/* Message input */}
          <div className="border-top p-3 bg-light mb-auto">
            <Form className="d-flex">
              <Form.Control type="text" placeholder="Write something..." />
              <Button variant="success" className="ms-2">Send</Button>
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
