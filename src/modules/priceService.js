
import axios from "axios";

export const getPrices = async () => {
  const response = await axios.get("https://nerkhara.com/api/v1/latest.json");

  return response.data.items;
};

export const selectedPrices = async () => {
  const prices = await getPrices();

  const selectedIds = [
    "usd",
    "usdt",
    "eur",
    "try",
    "aed",
    "gold-18k",
    "gold-24k",
    "coin-emami",
    "coin-bahar-azadi",
    "coin-half",
    "coin-quarter",
    "xau",
    "silver-999",
    "btc",
  ];

  return prices.filter((item) => selectedIds.includes(item.id));
};
