# QueueLess – Smart Queue Management System

**A simple QR-based queue management system that helps shops manage customer waiting lines digitally.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?logo=vercel)](https://queueless-inky.vercel.app/)

## Live Application

- **Frontend:** https://queueless-inky.vercel.app/
- **Backend:** https://queueless-backend-b7hu.onrender.com/
- **GitHub:** https://github.com/amansah23

## About the Project

QueueLess is a MERN-stack queue management application designed for small businesses such as barber shops, salons and service-based stores.

Shopkeepers can register, manage their customer queues and generate a unique QR code for their shop. Customers scan the QR code using their smartphones, check the current waiting count and optionally join the queue without creating an account.

The application provides token-based tracking so customers can check their queue status while shopkeepers manage the queue through a dashboard.

## Features

### Shopkeeper Features
- Secure registration and login.
- Individual shop profile for every registered shopkeeper.
- Dashboard displaying queue statistics.
- Add customers manually using their name and phone number.
- View and manage customer queue entries.
- Update customer status: Waiting, Serving and Completed.
- Delete queue entries.
- Call Next functionality.
- Unique QR code for every shop.
- Downloadable shop QR code.

### Customer Features
- Scan the shop's QR code using a smartphone.
- View the shop name and current waiting count.
- Join the queue using name and mobile number.
- Receive a unique queue token.
- Track queue status using the token.
- View people ahead and estimated waiting time.
- Refresh tracking information manually.

### Additional Features
- Multi-shop data isolation.
- Public customer pages without customer registration.
- Automatic waiting-count refresh every 10 seconds.
- Responsive user interface.
- REST API integration.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Icons | Lucide React |
| HTTP Client | Axios |
| QR Generation | qrcode.react |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT |
| Password Security | bcryptjs |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |
| AI Development Tool | Code0 VS Code Extension |

## Application Architecture

```text
                 Shopkeeper / Customer
                          |
                          v
                  React + Vite Frontend
                       (Vercel)
                          |
                    Axios REST API
                          |
                          v
                  Node.js + Express
                       (Render)
                          |
              Authentication Middleware
                          |
                          v
                    Controllers
                          |
                          v
                   Mongoose Models
                          |
                          v
                    MongoDB Atlas
```

### Multi-Tenant Architecture

Each shopkeeper has an independent shop profile.

- Every shop has a unique slug.
- Queue records are associated with a `shopId`.
- Authenticated backend requests identify the shop through the logged-in user.
- Queue operations are scoped to the authenticated shop.
- Public customer endpoints expose only the information needed for joining and tracking.
- Customer phone numbers are not returned by public tracking APIs.

## Project Structure

```text
QueueLess/
|
|-- client/
|   |-- src/
|       |-- components/
|       |-- pages/
|       |-- services/
|       |-- App.jsx
|       |-- main.jsx
|
|-- server/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- server.js
|
|-- docs/
|   |-- code0-activities.md
|
|-- README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/amansah23/REPOSITORY-NAME.git
cd REPOSITORY-NAME
```

Replace `REPOSITORY-NAME` with the actual repository name.

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_secret
```

Start the backend:

```bash
npm run dev
```

The backend will run locally at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend will run locally at the Vite development URL.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a shopkeeper |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get authenticated user |

### Queue Management (Protected)

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/queue` | Add a customer |
| GET | `/api/queue` | Get shop customers |
| PATCH | `/api/queue/:id/status` | Update customer status |
| DELETE | `/api/queue/:id` | Delete a customer |

### Public Customer APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/queue/public/:slug` | Get public shop details and waiting count |
| POST | `/api/queue/public/:slug/join` | Join the queue |
| GET | `/api/queue/public/:slug/:token` | Track queue token |

## Deployment

QueueLess is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

### Production Environment Variables

Backend:

- `MONGO_URI`
- `JWT_SECRET`
- `PORT` (provided by the hosting platform)

Frontend:

- `VITE_API_URL` – Production backend API URL ending in `/api`.

The production QR code must use the deployed frontend URL instead of localhost so customers can scan it from their own smartphones.

Never commit real `.env` files, database credentials or JWT secrets to GitHub.

## Testing and Verification

The following application workflows were tested:

- Shopkeeper registration and login.
- Protected API access.
- Adding and retrieving customers.
- Updating and deleting queue entries.
- Public shop details and waiting count.
- Joining the queue through the public page.
- Token generation and customer tracking.
- Shop-specific queue data isolation.
- QR code generation and mobile access.
- Production frontend and backend connectivity.

## AI Development Experience – Code0

The Code0 VS Code Extension was used as an AI-assisted development and code-review tool.

The following activities were performed during development:

### 1. Backend Architecture and API Review
- Reviewed Express controllers, routes and MongoDB models.
- Analyzed authentication, queue operations, token generation and data isolation.
- Independently verified API behavior through backend testing.
- Outcome: Improved understanding of backend architecture and identified areas requiring validation.

### 2. Frontend Component Review
- Reviewed React pages, reusable components and application routing.
- Analyzed form validation, UI structure and frontend API integration.
- Independently tested the main shopkeeper and customer workflows.
- Outcome: Better understanding of component responsibilities and application flow.

### 3. API Integration Review
- Examined the communication between frontend Axios requests and backend Express routes.
- Reviewed request payloads, endpoint paths and authentication headers.
- Independently verified the API integration through application testing.
- Outcome: Improved API consistency and integration understanding.

### 4. Security Review
- Reviewed JWT authentication, password hashing, shop-level data isolation and public API responses.
- Examined environment variable handling and customer information exposure.
- Independently checked authentication and public customer tracking behavior.
- Outcome: Identified security considerations and verification requirements for production.

### 5. Deployment Configuration Review
- Reviewed the Vercel frontend, Render backend and MongoDB Atlas deployment setup.
- Examined production API configuration and QR code URL behavior.
- Independently tested the deployed application and smartphone QR scanning workflow.
- Outcome: Successfully deployed the application and verified its main customer journey.

Code0 was used to assist with analysis and development. Its suggestions were reviewed rather than accepted blindly, and application behavior was independently tested.

Detailed activity documentation: [`docs/code0-activities.md`](docs/code0-activities.md)

## Future Improvements

- Configurable service-wise waiting time.
- Rate limiting for public APIs.
- Improved queue query performance for larger datasets.
- Real-time customer status updates.
- Notification support.
- Enhanced customer data protection.

## Author

**Aman Kumar Sah**

- GitHub: https://github.com/amansah23

---

**QueueLess – Making customer queues simpler, smarter and more organized.**