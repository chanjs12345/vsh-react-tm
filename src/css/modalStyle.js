export const modalStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    transform: 'translate(-50%, -50%)',
    maxWidth: '1000px',
    width: 'max-content', // Ensure responsiveness on smaller screens
    maxHeight: '90vh', // Prevent exceeding viewport height
    padding: '20px',
    borderRadius: '12px', // Softer rounded corners
    boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.2)', // Larger shadow for a modern look
    overflowY: 'auto', // Add scroll if content overflows
    backgroundColor: '#ffffffff', // Ensure clean background
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // Slightly darker for better focus
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px', // Ensures padding when resizing
  },
};