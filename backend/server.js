
const express = require("express");
const cors = require("cors");
const postRoutes = require("./routes/posts");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/posts", postRoutes);

// Global Error Middleware
app.use(errorHandler);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
