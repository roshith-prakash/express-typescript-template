# ⚙️ Express + TypeScript Template

A clean and modular Express.js server boilerplate built with TypeScript. Designed for scalability, maintainability, and rapid API development.

---

## 🚀 Features

- 🛠 **TypeScript** for type safety and better DX.
- 🔐 **Helmet** for securing HTTP headers.
- 🌐 **CORS** with a customizable whitelist.
- 🚦 **Rate Limiting** via `express-rate-limit`.
- ⚙️ **Middleware** structure for scalability.
- 📁 **Modular File Organization**.
- 🧩 **Environment Config** with `dotenv`.
- 📦 **Scripted Dev & Build Workflows**.
- 📤 **Optional Uploads Setup** (`npm run setup:uploads`) to install and configure `multer` + `cloudinary`.

---

## 📦 Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v22 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

---

## ⚙️ Installation

1. **Clone the Repository**:

```bash
git clone https://github.com/roshith-prakash/express-template.git
cd express-template
```

2. **Install Dependencies**:

```bash
npm install
```

3. **Set Up Environment Variables**:

Create a `.env` file in the root directory and define:

```env
PORT=4000
```

---

## 🧪 Usage

### Development Workflow

Run the TypeScript compiler in watch mode and the server concurrently with a single command:

```bash
npm run dev
```

### Build the Project

Compile TypeScript to JavaScript:

```bash
npm run build
```

### Run the Server

Start the compiled server:

```bash
npm run server
```

---

## 📁 Project Structure

```
./
│
├── constants/     # Constant values
├── controllers/   # Route handler logic
├── functions/     # Helper functions / reusable logic
├── middleware/    # Express middleware (e.g., error handling, auth)
├── routes/        # API route definitions
├── types/         # Custom TypeScript types and interfaces
├── utils/         # Utility functions (e.g., validators, formatters)
├── scripts/       # Setup scripts (e.g., optional multer + cloudinary setup)
│
├── index.ts       # Main server entry point
```

---

## 🔧 Middleware Stack

- **Helmet** – Adds security-enhancing HTTP headers
- **CORS** – Restricts browser requests to whitelisted domains
  ```ts
  const whitelist = ["http://localhost:3000"];
  ```
- **Rate Limiter** – Limits each IP to 50 requests per minute (`draft-8` standard headers)
- **Body Parsing** –
  - `express.json()` for JSON payloads
  - `express.urlencoded({ extended: true })` for form submissions

---

## 🌐 Routes

### Default Route

- **Endpoint**: `/api/v1`
- **Method**: `GET`
- **Response**:
  ```
  We are good to go!
  ```

### API Routes

- Prefixed with `/api/v1`
- Defined in `routes/` and handled by corresponding `controllers/`

---

## 🔧 Customization

- **Whitelist Domains**  
  Update the `whitelist` array in the CORS configuration in `index.ts`.

- **Add Routes**  
  Create a new route file in `routes/`, define your controller in `controllers/`, and register it in the main route file.

- **Add Middleware**  
  Drop middleware into the `middleware/` folder and wire it up in `index.ts`.

---

## 📜 Scripts

```json
"scripts": {
  "build": "npx tsc",
  "dev": "concurrently \"npx tsc --watch\" \"nodemon dist/index.js\"",
  "server": "node dist/index.js",
  "setup:uploads": "node scripts/setup-uploads.mjs"
}
```

### Optional: Add File Uploads (`multer` + `cloudinary`)

To install `cloudinary`, `multer`, and `@types/multer`, generate `utils/cloudinary.ts` and `utils/multer.ts`, re-export them from `utils/index.ts`, and add Cloudinary placeholders to `.env`:

```bash
npm run setup:uploads
```

---
