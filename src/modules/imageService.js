
import sharp from "sharp";
import path from "path";

export const createPriceImage = async (prices) => {
  const formatPrice = (price) => {
    if (price === null || price === undefined) {
      return "ناموجود";
    }

    return new Intl.NumberFormat("fa-IR").format(
      Math.round(Number(price))
    );
  };

  const findPrice = (id) => {
    return prices.find((item) => item.id === id);
  };

  const escapeXml = (text) => {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  const template = path.join(
    process.cwd(),
    "src/assets/market-template.webp"
  );

  const positions = [
    // ارزهای خارجی
    { id: "usd", x: 650, y: 350 },
    { id: "usdt", x: 180, y: 350 },

    { id: "eur", x: 650, y: 448 },
    { id: "try", x: 180, y: 448 },

    { id: "aed", x: 650, y: 546 },
    { id: "gbp", x: 180, y: 546 },

    { id: "chf", x: 650, y: 644 },
    { id: "rub", x: 180, y: 644 },

    // طلا و سکه
    { id: "gold-18k", x: 650, y: 856 },
    { id: "gold-24k", x: 180, y: 856 },

    { id: "coin-emami", x: 650, y: 954 },
    { id: "coin-bahar-azadi", x: 180, y: 954 },

    { id: "coin-half", x: 650, y: 1052 },
    { id: "coin-quarter", x: 180, y: 1052 },

    { id: "xau", x: 650, y: 1150 },
    { id: "silver-999", x: 180, y: 1150 },

    // ارزهای دیجیتال
    { id: "btc", x: 650, y: 1362 },
    { id: "eth", x: 180, y: 1362 },

    { id: "doge", x: 650, y: 1460 },
    { id: "pepe", x: 180, y: 1460 },
  ];

  let content = "";

  positions.forEach((item) => {
    const data = findPrice(item.id);

    const price = data
      ? data.price_irt ?? data.price
      : null;

    content += `
      <text
        x="${item.x}"
        y="${item.y}"
        text-anchor="end"
        font-family="Arial"
        font-size="23"
        font-weight="bold"
        fill="#145E5E"
      >
        ${escapeXml(formatPrice(price))}
      </text>
    `;
  });

  const svg = `
    <svg
      width="1000"
      height="1700"
      xmlns="http://www.w3.org/2000/svg"
    >
      ${content}
    </svg>
  `;

  return await sharp(template)
    .composite([
      {
        input: Buffer.from(svg),
        top: 0,
        left: 0,
      },
    ])
    .png()
    .toBuffer();
};
