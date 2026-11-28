
import express from "express";

import {
  getSageAuthorizationUrl,
  verifySageState,
  exchangeSageCode,
} from "./auth";

import { saveSageTokens } from "./token-store";

const app = express();
const PORT = 3000;

// Step 1: Start Sage login
app.get("/api/sage/login", (req, res) => {
  try {
    const authorizationUrl = getSageAuthorizationUrl();
    res.redirect(authorizationUrl);
  } catch (error) {
    console.error("Sage login failed:", error);
    res.status(500).send("Unable to start Sage login.");
  }
});

// Step 2: Receive Sage callback
app.get("/api/sage/callback", async (req, res) => {
  try {
    const code =
      typeof req.query.code === "string"
        ? req.query.code
        : "";

    const state =
      typeof req.query.state === "string"
        ? req.query.state
        : "";

    if (!code || !state) {
      res.status(400).send("Missing authorization code or state");
      return;
    }

    if (!verifySageState(state)) {
      res.status(403).send("Invalid OAuth state");
      return;
    }

    const tokens = await exchangeSageCode(code);

    await saveSageTokens(tokens);

    console.log("Sage authentication successful!");

    res.send("Sage authentication successful! You can close this page.");
  } catch (error) {
    console.error("Sage authentication failed:", error);
    res.status(500).send("Sage authentication failed.");
  }
});

// Step 3: Start server
app.listen(PORT, () => {
  console.log(`Sage callback server running at http://localhost:${PORT}`);
});

