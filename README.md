# Food Sharing Platform - Server Side

This is the backend server for the Food Sharing Platform, responsible for handling API endpoints, authentication, food management, and MongoDB integration.

## Technologies Used

- Node.js
- Express.js
- MongoDB + Mongoose
- Firebase Admin SDK (JWT Token Verification)
- CORS
- Dotenv
- Nodemon



##  Firebase Admin Setup

1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Create a project.
3. Navigate to `Project Settings > Service accounts`.
4. Generate a new private key and place the downloaded JSON in `config/firebase-service-account.json`.
5. **Never commit this file to GitHub.**

## 🚀 API Endpoints

| Method | Route                  | Description                     | Auth Required |
|--------|------------------------|---------------------------------|----------------|
| GET    | `/foods`               | Get all food items              | No             |
| POST   | `/foods`               | Add new food                    | Yes            |
| GET    | `/foods/user`          | Get foods by user email         | Yes            |
| DELETE | `/foods/:id`           | Delete a food                   | Yes            |
| GET    | `/requests`            | Get food requests for user      | Yes            |
| POST   | `/requests`            | Submit food request             | Yes            |

## 🛡️ JWT Authentication with Firebase

The client must send a Firebase ID token in the `Authorization` header: