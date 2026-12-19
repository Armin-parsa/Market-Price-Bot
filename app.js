import "dotenv/config";
import bot from "./src/config/telegram.js";
import { selectedPrices } from "./src/modules/priceService.js";
import { createPriceImage } from "./src/modules/imageService.js";
bot.command("test", async (ctx) => {
  try {
    await bot.telegram.sendMessage(
      process.env.CHANNEL_ID,
      "🚀 ربات اطلاع‌رسانی قیمت بازار با موفقیت به کانال متصل شد!",
    );
    await ctx.reply("پیام با موفقیت به کانال ارسال شد ✅");
  } catch (error) {
    console.log("ERROR:", error);
    await ctx.reply(error.message);
  }
});
bot.launch();
console.log("Telegram Bot is running");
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

sendPrices();

setInterval(sendPrices, 15 * 60 * 1000);

