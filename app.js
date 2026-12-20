
import "dotenv/config";
import express from "express";
import cron from "node-cron";
import bot from "./src/config/telegram.js";
import { selectedPrices } from "./src/modules/priceService.js";
import { createPriceImage } from "./src/modules/imageService.js";

const app = express();

const sendPrices = async () => {
  try {
    const prices = await selectedPrices();

    const image = await createPriceImage(prices);

    await bot.telegram.sendPhoto(
      process.env.CHANNEL_ID,
      { source: image },
      {
        caption: "📊 گزارش قیمت بازار | بروزرسانی هر ۱۵ دقیقه",
      }
    );

    console.log("Price image sent successfully!");
  } catch (error) {
    console.log("Send Prices Error:", error.message);
  }
};

app.get("/", (req, res) => {
  res.send("Market Price Bot is running!");
});

cron.schedule("*/15 * * * *", () => {
  sendPrices();
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  sendPrices();
});
