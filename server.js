const express = require("express");
const { links, saveLinks } = require("./links-data");
const linksRouter = require("./routes/links");

const app = express();
const PORT = 3000;

app.use(express.json());

// LOGGER MIDDLEWARE
app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(
      `${req.method} ${req.originalUrl} - ${res.statusCode} - ${duration}ms`
    );
  });

  next();
});

// API ROUTES
app.use("/api/links", linksRouter);

// SHORT URL REDIRECTION
app.get("/:code", (req, res) => {
  const link = links.find(item => item.code === req.params.code);

  if (!link) {
    return res.status(404).send("Short URL not found.");
  }

  link.clicks++;
  saveLinks();

  res.redirect(link.originalUrl);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});