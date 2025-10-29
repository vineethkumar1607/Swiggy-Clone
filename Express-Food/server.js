// server.js
import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import puppeteer from "puppeteer";

const app = express();
app.use(cors());

// 🍔 Fetch restaurant list
app.get("/api/restaurants", async (req, res) => {
  try {
    const apiUrl =
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.4833526&lng=78.3870668&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";

    const response = await fetch(apiUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36",
        Accept: "application/json, text/plain, */*",
      },
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Proxy Error (Restaurant List):", error);
    res.status(500).json({ error: "Proxy Server Error" });
  }
});

// 🍽️ Fetch menu for a specific restaurant
app.get("/api/menu", async (req, res) => {
  const { restaurantId } = req.query;
  if (!restaurantId) {
    return res.status(400).json({ error: "Missing restaurantId" });
  }

  const apiUrl = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.4833526&lng=78.3870668&restaurantId=${restaurantId}&catalog_qa=undefined&submitAction=ENTER`;

  try {
    const response = await fetch(apiUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Accept: "application/json, text/plain, */*",
        "Accept-Language": "en-US,en;q=0.9",
        Referer: "https://www.swiggy.com/",
        Origin: "https://www.swiggy.com",
      },
    });

    if (!response.ok) {
      console.error("❌ Swiggy responded with status:", response.status);
      return res.status(response.status).json({ error: "Swiggy API Error" });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("💥 Proxy Server Error (Menu):", error);
    res.status(500).json({ error: "Failed to fetch or parse Swiggy menu data" });
  }
});

const PORT = 5000;
app.listen(PORT, () =>
  console.log(`Proxy server running on http://localhost:${PORT}`)
);


