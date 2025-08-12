import { Toast } from 'react-bootstrap';

function ToastAlert({ show, onClose, message }) {
  return (
    <Toast show={show} onClose={onClose} delay={3000} autohide>
      <Toast.Header>
        <strong className="me-auto">Notice</strong>
      </Toast.Header>
      <Toast.Body>{message}</Toast.Body>
    </Toast>
  );
}

export default ToastAlert;