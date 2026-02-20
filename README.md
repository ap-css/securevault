# SecureVault Banking App

A modern, beautifully designed banking application built with React. This is a frontend-only project featuring user registration, authentication, and comprehensive banking features.

## Features

- **User Registration**: Complete registration form with validation
- **Sign In**: Secure authentication with username and password
- **Dashboard**: Beautiful home page with account overview
- **Balance Display**: Real-time account balance
- **Credit/Debit**: Add or withdraw money with transaction history
- **Transaction History**: View all past transactions
- **Other Services**: Access to various banking services

## Getting Started

### Prerequisites

- Node.js (v20.19.0 or higher recommended)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd securevault-banking
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in the terminal)

## Usage

1. **Register**: Click "Register Now" to create a new account
2. **Sign In**: Use your username and password to sign in
3. **Home**: View your balance, make transactions, and access services

## Technology Stack

- React 19
- React Router DOM
- Vite
- CSS3 (with animations and gradients)

## Project Structure

```
securevault-banking/
├── src/
│   ├── pages/
│   │   ├── Registration.jsx
│   │   ├── SignIn.jsx
│   │   └── Home.jsx
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Notes

- All user data is stored in browser localStorage (frontend-only)
- Data persists across browser sessions
- Each user gets a unique account with transaction history
