# CoreDose® Premium Fitness Supplement Platform

An enterprise-grade, world-class fitness supplement ecommerce platform engineered for maximum performance, featuring a dark luxury aesthetic, robust backend APIs, AI-ready architecture, and an advanced admin suite.

## 🚀 Architecture Overview

This platform uses a decoupled Monorepo structure containing a highly optimized Next.js frontend and a scalable Node.js/Express backend. 

### Frontend (Next.js 15 App Router)
*   **Framework**: Next.js (React)
*   **Styling**: Tailwind CSS, CSS Variables (Dark Luxury Theme)
*   **Animations**: Framer Motion
*   **State Management**: React State / Context (ready for Zustand)
*   **Architecture**: App Router, Server Components, Modular Layouts

### Backend (Node.js & Express)
*   **Framework**: Express.js with TypeScript
*   **Database**: MongoDB with Mongoose ODM
*   **Authentication**: JSON Web Tokens (JWT) + bcrypt
*   **Integrations**: Razorpay (Payments), Cloudinary (Images), AI Coach placeholder
*   **Security**: Helmet, express-rate-limit, cors

## 🛠️ Key Features

1.  **Immersive UI/UX**: Cinematic visual presentation with glassmorphism, hover animations, and high-contrast typography (Bebas Neue & Barlow).
2.  **Advanced Checkout**: Fully structured cart and secure checkout flow equipped with Razorpay hooks.
3.  **Comprehensive Admin Suite**: Role-Based Access Control (RBAC) protecting Product, Order, User, Coupon, and CMS dashboards.
4.  **AI Coach Module**: Neural algorithm simulation for personalized supplement stack recommendations.
5.  **User Dashboard**: Order tracking, Wishlist, and real-time Notification center.
6.  **Brand Philosophy CMS**: Science, About, and FAQ pages that build extreme brand trust.
7.  **VPS Ready**: Complete Docker containerization (`docker-compose`) for seamless multi-container deployment.

## 💻 Local Development Setup

### 1. Prerequisites
*   Node.js (v18+)
*   MongoDB (Local or Atlas)
*   Docker (Optional, for VPS deployment)

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory:
```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=supersecretcoredosekey2026
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```
Run the seed script to populate the database:
```bash
npm run data:import
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```
Create a `.env` file in the `frontend` directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```
Start the frontend server:
```bash
npm run dev
```

## 🐳 Docker / VPS Deployment

To deploy the entire stack (Frontend, Backend, MongoDB) using Docker:

1. Ensure Docker and Docker Compose are installed on your VPS.
2. Clone the repository and configure `.env` files.
3. Run the following command from the root directory:
```bash
docker-compose up --build -d
```
The application will be running securely inside interconnected Docker containers.

## 🛡️ License & Copyright
© 2026 CoreDose®. Built for extreme performance. Do not duplicate without permission.
