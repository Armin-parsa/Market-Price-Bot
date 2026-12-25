
import "dotenv/config";
import bot from "./src/config/telegram.js";
import { selectedPrices } from "./src/modules/priceService.js";
import { createPriceImage } from "./src/modules/imageService.js";

const sendPrices = async () => {
  try {
    const prices = await selectedPrices();

    const image = await createPriceImage(prices);

    await bot.telegram.sendPhoto(
      process.env.CHANNEL_ID,
      { source: image },
      {
        caption: "📊 گزارش قیمت بازار | بروزرسانی هر ۳۰ دقیقه",
      }
    );

    console.log("Price image sent successfully!");

  } catch (error) {
    console.log("Send Prices Error:", error.message);
    throw error;
  }
};

await sendPrices();

console.log("Bot finished successfully!");
