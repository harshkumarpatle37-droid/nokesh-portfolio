# Nokesh Portfolio

Portfolio website for Nokesh Patle, Graphic Designer and Video Editor.

## Development

```powershell
npm install
npm run dev
```

Open `http://127.0.0.1:5173/`.

## Production build

```powershell
npm run build
```

## Contact inquiry backend (MongoDB Atlas)

The contact form submits inquiries to the Express API, which stores them in
MongoDB Atlas. Keep the Atlas connection string on the backend; never put it in
the frontend or commit it to Git.

1. Create a MongoDB Atlas database user and allow the backend's IP address in
   Atlas Network Access.
2. Copy `backend/.env.example` to `backend/.env` and replace `<db_password>`
   in `MONGODB_URI` with the database user's password. URL-encode any special
   characters in the password. Keep this URI only in the backend environment;
   never add it to a `VITE_` variable or a frontend file.
3. Install dependencies from the repository root:

   ```powershell
   npm install --prefix backend
   ```

4. Start the API and frontend in separate terminals:

   ```powershell
   npm run dev:backend
   npm run dev
   ```

The API listens on `http://127.0.0.1:5000` by default. To change it, set
`PORT` in `backend/.env`. The frontend uses this local API URL by default; set
`VITE_API_URL` in `frontend/.env.local` if the API is hosted elsewhere.

For deployment, set `MONGODB_URI`, `CLIENT_ORIGIN`, and `PORT` as backend
environment variables. Set `CLIENT_ORIGIN` to the deployed frontend's exact
origin and `VITE_API_URL` to the deployed API base URL.
