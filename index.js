const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

// Example endpoint that makes a GET request to another API
app.get("/proxy", async (req, res) => {
  try {
    // You can change this target URL to any API endpoint
    const response = await axios.get("https://jsonplaceholder.typicode.com/todos/1");

    // Send back the data received from the external API
    res.json(response.data);
  } catch (error) {
    console.error("Error fetching external data:", error.message);
    res.status(500).json({ error: "Failed to fetch external data" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
