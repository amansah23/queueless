# QueueLess – Smart Queue Management System

QueueLess is a MERN stack application designed to simplify customer queue management for small businesses such as salons, clinics and service centres.

It allows businesses to manage customer waiting lists, generate queue tokens, update service status and lets customers track their queue without repeatedly asking staff about their turn.

## Features

- **Customer Management:** Add and manage customers with name, phone number and service details.
- **Automatic Token Generation:** Generate sequential queue tokens.
- **Queue Dashboard:** View total, waiting, serving and completed customers.
- **Call Next:** Move the next waiting customer to serving status.
- **Queue Tracking:** Customers can check their token status and estimated waiting time.
- **Status Management:** Update customer status and remove queue entries.
- **Data Persistence:** Store queue records in MongoDB.
- **Input Validation:** Validate customer details and handle invalid requests.
- **Responsive Interface:** Simple dashboard for different screen sizes.

## Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Development Tools**
- VS Code
- Code0 AI IDE Extension
- Postman
- Git and GitHub

## Application Architecture

QueueLess follows a client-server architecture.

```text
React Frontend
      |
      | Axios HTTP Requests
      |
Express REST APIs
      |
Controllers
      |
Mongoose Models
      |
MongoDB Atlas
```

## Project Structure

```text
queueless/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── App.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/amansah23/queueless.git
cd queueless
```

### 2. Setup backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start backend:

```bash
npm run dev
```

### 3. Setup frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local Vite URL in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/queue | Add customer |
| GET | /api/queue | Get all customers |
| GET | /api/queue/:token | Track customer |
| PATCH | /api/queue/:id/status | Update status |
| DELETE | /api/queue/:id | Delete customer |

## Testing

The major application workflows were tested, including:

- Creating customers and generating tokens.
- Fetching customer queue records.
- Tracking customers using token numbers.
- Updating customer service status.
- Deleting customer records.
- Validating invalid inputs and API responses.

## AI Development Experience – Code0

Code0 AI IDE was used as a development assistant throughout the project.

The following development activities involved Code0:

1. **Project Architecture Planning:** Analysed the application structure, frontend-backend communication and MongoDB schema.
2. **Backend Review:** Reviewed Express routes, controllers, database operations and token generation logic.
3. **Frontend Review:** Analysed React components, Axios integration, form validation and UI functionality.
4. **Security and Reliability Review:** Investigated API data exposure, validation issues and potential backend reliability problems.
5. **Debugging and Testing:** Used AI-assisted analysis to identify potential issues and independently verified the suggested changes.

AI-generated suggestions were reviewed before implementation. Application workflows and API responses were independently tested during development.

## Screenshots

Add application screenshots in the `screenshots/` folder.

## Limitations

- Designed as a single-business MVP.
- Queue updates use periodic refresh rather than WebSockets.
- Authentication and role-based access are not included.
- Estimated waiting time uses a simplified service-time assumption.

## Future Improvements

- Business authentication and multi-business support.
- Real-time queue updates using Socket.io.
- Configurable service durations.
- Customer notifications.
- Analytics and queue history.

## Author

**Aman Kumar Sah**

GitHub: https://github.com/amansah23