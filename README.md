# POD – Proof of Delivery Application

## Description
A web application for managing delivery records. Drivers can submit POD details and invoice images, while administrators can review, verify or reject submissions.

## Features
- User registration, login and email verification.
- Role-based access for drivers and admins.
- Create and view POD records.
- Upload invoice images.
- Admin verification and rejection.
- Search and filter delivery records.

## Technologies
- React.js, Vite, JavaScript, Axios
- Node.js, Express.js
- MongoDB, Mongoose
- JWT, Bcrypt
- Cloudinary, Resend

## Live Demo
- Frontend: https://podinvoice.netlify.app/
- Backend: https://pod-backend-ljfi.onrender.com/

## GitHub
- Frontend: https://github.com/harithaemi/POD-Frontend.git
- Backend: https://github.com/harithaemi/POD-Backend.git
- 
## Architecture
React frontend communicates with Express REST APIs using Axios. MongoDB stores application data, Cloudinary stores invoice images, and Resend handles email verification.

## Installation

```bash
npm install
npm run dev
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

## Screenshots
### Login Page
(screenshots/Login.png)

### Driver Dashboard
(screenshots/driver-dashboard.png)

### Create POD
(screenshots/Form.png)

### Admin Dashboard
[dark mode](screenshots/AdminUI.png)
[default mode](screenshots/adminBright.png)



## Code0 – AI Development Experience

I used the Code0 VS Code extension for the following tasks:

1. **Dependency checking:** Identified packages with available updates. Verified versions using npm commands.
2. **GitHub commands:** Received guidance on Git commands. Verified successful commits and pushes on GitHub.
3. **Package installation:** Used Code0 to identify required packages. Verified installations through `package.json` and application testing.

I independently verified its suggestions before applying them.

## Author
Haritha Manoj
