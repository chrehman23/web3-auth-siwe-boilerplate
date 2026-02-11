import React, { useState } from 'react';
import { ethers } from 'ethers';
import { Container, Card, Button, Spinner, Alert, Badge } from 'react-bootstrap';

function App() {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState(null);

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    setStatus(null);

    try {
      if (!window.ethereum) {
        throw new Error("MetaMask is not installed. Please install it to continue.");
      }
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const userAddress = await signer.getAddress();
      setAddress(userAddress);

      setStatus('Fetching security nonce...');
      const response = await fetch(`http://localhost:5000/api/nonce?address=${userAddress}`);
      const { nonce } = await response.json();

      setStatus('Please sign the message in MetaMask...');
      const message = `I am signing into this app with nonce: ${nonce}`;
      const signature = await signer.signMessage(message);

      setStatus('Verifying signature...');
      const verifyRes = await fetch('http://localhost:5000/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address: userAddress, signature, nonce })
      });

      const data = await verifyRes.json();
      if (data.success) {
        setStatus('Login Successful!');
      } else {
        throw new Error("Verification failed.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex align-items-center justify-content-center" style={{ minHeight: "100vh" }}>
      <Card style={{ width: '400px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
        <Card.Body className="text-center p-4">
          <Card.Title className="mb-4 fw-bold">Web3 Auth</Card.Title>

          {address && (
            <div className="mb-3">
              <Badge bg="light" text="dark" className="p-2 border">
                {address.substring(0, 6)}...{address.substring(address.length - 4)}
              </Badge>
            </div>
          )}

          {error && <Alert variant="danger" className="py-2 small">{error}</Alert>}
          {status && !error && <Alert variant="info" className="py-2 small">{status}</Alert>}

          <Button
            variant="primary"
            size="lg"
            className="w-100 mt-3 py-2 fw-bold"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" />
                Processing...
              </>
            ) : (
              address ? "Sign In Again" : "Connect Wallet"
            )}
          </Button>

          <Card.Text className="text-muted small mt-3">
            Secure login via Ethereum signature.
          </Card.Text>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default App;