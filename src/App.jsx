
import { useState } from "react";
import Modal from "./Modal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>React Portal Modal Demo</h1>
      <button
        onClick={openModal}
        style={{
          marginTop: '20px',
          padding: '12px 24px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 'bold'
        }}
      >
        Open Portal Modal
      </button>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <h2 style={{ color: '#333', marginBottom: '15px' }}>Welcome to the Portal Modal!</h2>
        <p style={{ color: '#555', lineHeight: '1.6', marginBottom: '10px' }}>
          This modal is rendered using React Portals. It appears outside the normal DOM hierarchy.
        </p>
        <p style={{ color: '#555', lineHeight: '1.6', marginBottom: '20px' }}>
          You can click the × button or click outside the modal to close it.
        </p>
        <div style={{ marginTop: '20px' }}>
          <button
            onClick={closeModal}
            style={{
              padding: '10px 20px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 'bold'
            }}
          >
            Close Modal
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default App;
