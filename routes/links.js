const express = require("express");
const router = express.Router();

const { links, saveLinks } = require("../links-data");

const RESERVED_ALIASES = ["api"];

function validateUrl(url) {
  try {
    const parsedUrl = new URL(url);
    return (
      parsedUrl.protocol === "http:" ||
      parsedUrl.protocol === "https:"
    );
  } catch {
    return false;
  }
}

// POST: Create a new short link
router.post("/", (req, res) => {
  const { url, alias } = req.body || {};

  if (!validateUrl(url)) {
    return res.status(400).json({
      message: "Please enter a valid HTTP or HTTPS URL."
    });
  }

  let code;

  if (alias !== undefined) {
    if (
      typeof alias !== "string" ||
      !/^[a-zA-Z0-9-]{3,20}$/.test(alias)
    ) {
      return res.status(400).json({
        message: "Alias must contain 3-20 letters, numbers or hyphens."
      });
    }

    if (RESERVED_ALIASES.includes(alias.toLowerCase())) {
      return res.status(400).json({
        message: "This alias is reserved."
      });
    }

    if (links.some(link => link.code.toLowerCase() === alias.toLowerCase())) {
      return res.status(409).json({
        message: "This alias is already taken."
      });
    }

    code = alias;
  } else {
    do {
      code = Math.random().toString(36).substring(2, 8);
    } while (links.some(link => link.code === code));
  }

  const newLink = {
    code,
    originalUrl: new URL(url).href,
    shortUrl: `http://localhost:3000/${code}`,
    clicks: 0,
    createdAt: new Date().toISOString()
  };

  links.unshift(newLink);
  saveLinks();

  res.status(201).json({
    message: "Short link created successfully.",
    ...newLink
  });
});

// GET: View all links
router.get("/", (req, res) => {
  res.status(200).json(links);
});

// GET: View one link
router.get("/:code", (req, res) => {
  const link = links.find(item => item.code === req.params.code);

  if (!link) {
    return res.status(404).json({
      message: "Link not found."
    });
  }

  res.status(200).json(link);
});

// PUT: Update an existing link
router.put("/:code", (req, res) => {
  const link = links.find(item => item.code === req.params.code);

  if (!link) {
    return res.status(404).json({
      message: "Link not found."
    });
  }

  const { url } = req.body || {};

  if (!validateUrl(url)) {
    return res.status(400).json({
      message: "Please enter a valid HTTP or HTTPS URL."
    });
  }

  link.originalUrl = new URL(url).href;
  saveLinks();

  res.status(200).json({
    message: "Link updated successfully.",
    ...link
  });
});

// DELETE: Remove a link
router.delete("/:code", (req, res) => {
  const index = links.findIndex(item => item.code === req.params.code);

  if (index === -1) {
    return res.status(404).json({
      message: "Link not found."
    });
  }

  links.splice(index, 1);
  saveLinks();

  res.status(200).json({
    message: "Link deleted successfully."
  });
});

module.exports = router;
