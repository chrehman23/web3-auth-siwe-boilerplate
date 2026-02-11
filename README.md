# 🛡️ Secure Web3 Auth: Sign-In with Ethereum (SIWE)

A professional Full-Stack boilerplate for onboarding users to Web3 applications using **MetaMask** and **Ethers.js**. This project demonstrates a secure authentication flow where the backend verifies the user's wallet signature to prevent spoofing and replay attacks.

## 🚀 Features

* **Secure Signature Verification:** Backend verification of ECDSA signatures.
* **Anti-Replay Protection:** Unique server-side nonce generation.
* **Modern UI:** Built with React & React-Bootstrap with interactive loading states.
* **Containerized:** Fully Dockerized (Frontend & Backend) for one-command deployment.
* **Scalable Architecture:** Separate concerns for Frontend (React) and Backend (Node.js).

---

## 🛠️ Tech Stack

- **Frontend:** React, React-Bootstrap, Ethers.js
- **Backend:** Node.js, Express, Ethers.js
- **DevOps:** Docker, Docker Compose

---

## 📐 How It Works (The Security Flow)

1.  **Frontend:** Requests a unique `nonce` from the Backend.
2.  **Backend:** Generates a random string (nonce) and stores it temporarily.
3.  **Frontend:** Asks MetaMask to sign a message containing that nonce.
4.  **Backend:** Recovers the public address from the signature and matches it against the provided address and nonce.
5.  **Success:** User is authenticated/created in the database.

---

## 🐳 Getting Started (Docker)

The fastest way to run this project is using Docker.

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed.

### Run the App
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git)
   cd YOUR_REPO_NAME
   docker-compose up --build