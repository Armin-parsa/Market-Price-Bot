
export const createPriceMessage = (prices) => {
  const formatPrice = (price) => {
    if (price === null || price === undefined) {
      return "ناموجود";
    }

    return new Intl.NumberFormat("fa-IR").format(
      Math.round(price)
    );
  };

  const findPrice = (id) => {
    return prices.find((item) => item.id === id);
  };

  const getPriceText = (id) => {
    const item = findPrice(id);

    if (!item) return "ناموجود";

    const price = item.price_irt ?? item.price;

    return formatPrice(price);
  };

  const getName = (id) => {
    const item = findPrice(id);

    return item ? item.name.fa : id;
  };

  const sections = [
    {
      title: "💵 ارزهای خارجی",
      ids: [
        "usd",
        "eur",
        "try",
        "aed",
        "usdt",
        "gbp",
        "chf",
        "rub",
      ],
    },
    {
      title: "🥇 طلا و سکه",
      ids: [
        "gold-18k",
        "gold-24k",
        "coin-emami",
        "coin-bahar-azadi",
        "coin-half",
        "coin-quarter",
        "xau",
        "silver-999",
      ],
    },
    {
      title: "₿ ارزهای دیجیتال",
      ids: [
        "btc",
        "eth",
        "doge",
        "pepe",
      ],
    },
  ];

  let message = "📊 قیمت لحظه‌ای بازار\n";
  message += "━━━━━━━━━━━━━━\n\n";

  sections.forEach((section) => {
    message += `${section.title}\n\n`;

    section.ids.forEach((id) => {
      message += `▪️ ${getName(id)}: ${getPriceText(id)} تومان\n`;
    });

    message += "\n";
  });

  message += "━━━━━━━━━━━━━━\n";
  message += "🕒 بروزرسانی خودکار هر ۳۰ دقیقه";

  return message;
};
