# **Book Reading Progress Tracker**

A backend API built with **Node.js** and **MongoDB** to track users' reading progress for various books. This application allows users to track their current page, reading time, and overall book details, providing a seamless way to monitor their reading journey.

## **Table of Contents**

- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)

  - [POST /api/reading-progress](#post-apireading-progress)
  - [GET /api/reading-progress/:userId](#get-apireading-progressuserid)
  - [PUT /api/reading-progress/:id](#put-apireading-progressid)
  - [DELETE /api/reading-progress/:id](#delete-apireading-progressid)
  - [GET /api/reading-progress](#get-apireading-progress)

- [Validation Rules](#validation-rules)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## **Installation**

1. Clone the repository:

   ```bash
   git clone https://github.com/abdulrrahmann/book-reading-progress-tracker.git
   cd book-reading-progress-tracker
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your MongoDB URI and any other environment variables:

   ```bash
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/mydatabase?retryWrites=true&w=majority
   JWT_SECRET=your_secret_key
   ```

4. Run the application:

   ```bash
   npm start
   ```

---

## **Usage**

The API allows you to create, update, delete, and retrieve reading progress records. You can interact with the backend using API tools like **Postman** or **Insomnia**.

---

## **API Endpoints**

### **POST /api/reading-progress**

Create a new reading progress record for a user.

**Request Body**:

```json
{
  "book_title": "The Catcher in the Rye",
  "book_author": "J.D. Salinger",
  "book_isbn": "9780316769488",
  "book_genre": "Fiction",
  "book_description": "A story about a disillusioned teenager named Holden Caulfield.",
  "book_published_date": "1951-07-16",
  "book_total_pages": 277,
  "book_language": "English",
  "current_page": 50,
  "start_date": "2025-10-01",
  "end_date": "2025-12-01",
  "last_read_date": "2025-10-05",
  "reading_time_in_minutes": 120
}
```

**Response**:

```json
{
  "success": true,
  "message": "Reading Progress created successfully!",
  "data": {
    "user_id": "68f8d5699ed361bba09b07fc",
    "book_title": "The Catcher in the Rye",
    "book_author": "J.D. Salinger",
    "book_isbn": "9780316769488",
    "book_description": "A story about a disillusioned teenager named Holden Caulfield.",
    "book_genre": "Fiction",
    "book_published_date": "1951-07-16T00:00:00.000Z",
    "book_total_pages": 277,
    "book_language": "English",
    "current_page": 0,
    "start_date": "2025-10-01T00:00:00.000Z",
    "end_date": null,
    "last_read_date": "2025-10-05T00:00:00.000Z",
    "reading_time_in_minutes": 120,
    "_id": "68f92300e6b3c176dfc74628",
    "createdAt": "2025-10-22T18:31:28.549Z",
    "updatedAt": "2025-10-22T18:31:28.549Z",
    "__v": 0
  }
}
```

---

### **GET /api/reading-progress/:userId**

Get all reading progress records for a specific user.

**Response**:

```json
{
  "success": true,
  "data": [
    {
      "_id": "60d21b4667d0d8992e610c85",
      "user_id": "60c72b2f9b1d4a1c0f3f1e1d",
      "book_title": "The Catcher in the Rye",
      "book_author": "J.D. Salinger",
      "book_genre": "Fiction",
      "book_total_pages": 277,
      "current_page": 50,
      "start_date": "2025-10-01T00:00:00.000Z",
      "last_read_date": "2025-10-05T00:00:00.000Z",
      "reading_time_in_minutes": 120
    },
    {
      "_id": "60d21b4667d0d8992e610c86",
      "user_id": "60c72b2f9b1d4a1c0f3f1e1d",
      "book_title": "To Kill a Mockingbird",
      "book_author": "Harper Lee",
      "book_genre": "Fiction",
      "book_total_pages": 324,
      "current_page": 124,
      "start_date": "2025-09-01T00:00:00.000Z",
      "last_read_date": "2025-09-20T00:00:00.000Z",
      "reading_time_in_minutes": 90
    }
  ]
}
```

---

### **PUT /api/reading-progress/:id**

Update an existing reading progress record.

**Request Body**:

```json
{
  "current_page": 100,
  "last_read_date": "2025-10-10",
  "reading_time_in_minutes": 150
}
```

**Response**:

```json
{
  "success": true,
  "message": "Reading progress with id: 68f92300e6b3c176dfc74628 updated successfully!",
  "data": {
    "_id": "68f92300e6b3c176dfc74628",
    "user_id": "68f8d5699ed361bba09b07fc",
    "book_title": "The Catcher in the Rye",
    "book_author": "J.D. Salinger",
    "book_isbn": "9780316769488",
    "book_description": "A story about a disillusioned teenager named Holden Caulfield.",
    "book_genre": "Fiction",
    "book_published_date": "1951-07-16T00:00:00.000Z",
    "book_total_pages": 277,
    "book_language": "English",
    "current_page": 0,
    "start_date": "2025-10-01T00:00:00.000Z",
    "end_date": null,
    "last_read_date": "2025-10-05T00:00:00.000Z",
    "reading_time_in_minutes": 120,
    "createdAt": "2025-10-22T18:31:28.549Z",
    "updatedAt": "2025-10-22T18:31:28.549Z",
    "__v": 0
  }
}
```

---

### **DELETE /api/reading-progress/:id**

Delete a specific reading progress record.

**Response**:

```json
{
  "message": "Reading progress record deleted successfully."
}
```

---

### **GET /api/reading-progress/:id**

Get a specific reading progress record.

**Response**:

```json
{
  "success": true,
  "message": "Find the reading progress with id: 68f92300e6b3c176dfc74628 ",
  "data": {
    "_id": "68f92300e6b3c176dfc74628",
    "user_id": "68f8d5699ed361bba09b07fc",
    "book_title": "The Catcher in the Rye",
    "book_author": "J.D. Salinger",
    "book_isbn": "9780316769488",
    "book_description": "A story about a disillusioned teenager named Holden Caulfield.",
    "book_genre": "Fiction",
    "book_published_date": "1951-07-16T00:00:00.000Z",
    "book_total_pages": 277,
    "book_language": "English",
    "current_page": 100,
    "start_date": "2025-10-01T00:00:00.000Z",
    "end_date": null,
    "last_read_date": "2025-10-10T00:00:00.000Z",
    "reading_time_in_minutes": 150,
    "createdAt": "2025-10-22T18:31:28.549Z",
    "updatedAt": "2025-10-22T18:34:07.473Z",
    "__v": 0
  }
}
```

---

## **Validation Rules**

- `current_page` must be less than or equal to `book_total_pages`.
- `end_date` must be greater than or equal to `start_date`.
- `last_read_date` must be greater than or equal to `start_date`.

---

## **Deployment**

1. **MongoDB Atlas**:

   - Set up a MongoDB Atlas cluster and use the connection string in the `.env` file for production.

2. **Heroku**:

   - Push the project to a GitHub repository and link it with Heroku to deploy.
   - Set environment variables for your MongoDB URI on Heroku's dashboard.

3. **AWS/DigitalOcean**:

   - Deploy the app on an EC2 instance (AWS) or a Droplet (DigitalOcean).
   - Set up environment variables for production.

---

## **Contributing**

1. Fork this repository.
2. Create a new branch (`git checkout -b feature/your-feature`).
3. Commit your changes (`git commit -am 'Add new feature'`).
4. Push to the branch (`git push origin feature/your-feature`).
5. Create a new Pull Request.

---

## **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
