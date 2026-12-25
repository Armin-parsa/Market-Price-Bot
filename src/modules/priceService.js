
import axios from "axios";

export const getPrices = async () => {
  try {
    const response = await axios.get(
      "https://nerkhara.com/api/v1/latest.json",
      {
        timeout: 10000,
      }
    );

    return response.data.items;
  } catch (error) {
    console.log("Get Prices Error:", error.message);
    throw error;
  }
};

export const selectedPrices = async () => {
  const prices = await getPrices();

  const selectedIds = [
    "usd",
    "usdt",
    "eur",
    "try",
    "aed",
    "gbp",
    "chf",
    "rub",
    "gold-18k",
    "gold-24k",
    "coin-emami",
    "coin-bahar-azadi",
    "coin-half",
    "coin-quarter",
    "xau",
    "silver-999",
    "btc",
    "eth",
    "doge",
    "pepe",
  ];

  return prices.filter((item) =>
    selectedIds.includes(item.id)
  );
};
