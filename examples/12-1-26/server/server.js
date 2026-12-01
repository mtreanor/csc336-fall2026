import express from "express";

const app = express();

// Serve the React app. Vite builds client/ into this public folder.
app.use(express.static("public"));

// This variable lives on the server, so every browser that visits shares it.
// It goes back to 0 whenever the server restarts.
let totalClicks = 0;

app.get("/count", (req, res) => {
    totalClicks = totalClicks + 1;
    console.log("React made a fetch call to the server. Total clicks: " + totalClicks);

    // Every request needs a response, or fetch in the browser waits forever.
    res.json({ total: totalClicks });
});

app.listen(3000);
