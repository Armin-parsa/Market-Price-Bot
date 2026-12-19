import sharp from "sharp";

export const createPriceImage = async (prices) => {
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

  const escapeXml = (text) => {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  };

  const sections = [
    {
      title: "💵 ارزهای خارجی",
      ids: ["usd", "usdt", "eur", "try", "aed"],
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
      ids: ["btc"],
    },
  ];

  const width = 1000;
  const cardWidth = 430;
  const cardHeight = 100;
  const gap = 20;

  let y = 190;
  let content = "";

  sections.forEach((section) => {
    const sectionPrices = section.ids
      .map((id) => findPrice(id))
      .filter((item) => item);

    if (sectionPrices.length === 0) return;

    content += `
      <text x="940" y="${y}" text-anchor="end"
        font-size="30" font-weight="bold" fill="#FBBF24">
        ${escapeXml(section.title)}
      </text>
    `;

    y += 30;

    sectionPrices.forEach((item, index) => {
      const column = index % 2;
      const row = Math.floor(index / 2);

      const x = 60 + column * (cardWidth + gap);
      const cardY = y + row * (cardHeight + gap);

      const price = item.price_irt ?? item.price;
      const name = item.name.fa || item.name.en || item.id;

      content += `
        <rect x="${x}" y="${cardY}"
          width="${cardWidth}" height="${cardHeight}"
          rx="18" fill="#1E293B"/>

        <text x="${x + cardWidth - 25}" y="${cardY + 38}"
          text-anchor="end" font-size="23"
          fill="#CBD5E1">
          ${escapeXml(name)}
        </text>

        <text x="${x + cardWidth - 25}" y="${cardY + 75}"
          text-anchor="end" font-size="27"
          font-weight="bold" fill="#FFFFFF">
          ${escapeXml(formatPrice(price))}
        </text>

        <text x="${x + 20}" y="${cardY + 75}"
          font-size="17" fill="#94A3B8">
          تومان
        </text>
      `;
    });

    const rows = Math.ceil(sectionPrices.length / 2);
    y += rows * (cardHeight + gap) + 35;
  });

  const height = y + 100;

  const svg = `
    <svg width="${width}" height="${height}"
      xmlns="http://www.w3.org/2000/svg">

      <rect width="100%" height="100%" fill="#101827"/>

      <text x="500" y="75"
        text-anchor="middle" font-size="43"
        font-weight="bold" fill="#FFFFFF">
        MARKET PRICE
      </text>

      <text x="500" y="125"
        text-anchor="middle" font-size="24"
        fill="#94A3B8">
        گزارش قیمت لحظه‌ای بازار
      </text>

      <line x1="60" y1="155" x2="940" y2="155"
        stroke="#334155" stroke-width="2"/>

      ${content}

      <line x1="60" y1="${height - 75}"
        x2="940" y2="${height - 75}"
        stroke="#334155" stroke-width="2"/>

      <text x="500" y="${height - 35}"
        text-anchor="middle" font-size="20"
        fill="#94A3B8">
        بروزرسانی خودکار هر ۱۵ دقیقه
      </text>

    </svg>
  `;

  return await sharp(Buffer.from(svg))
    .png()
    .toBuffer();
};