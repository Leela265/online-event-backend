import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

console.log("Loaded ENV URL:", process.env.SUPABASE_URL);

import app from "./src/app.js";

const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});