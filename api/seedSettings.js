const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load .env
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// Load model
const Settings = require('./v1/admin/Model/settings');

mongoose.connect(process.env.mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(async () => {
  console.log("✅ Connected to MongoDB");

  let settings = await Settings.findOne({});
  if (!settings) {
    settings = new Settings({
      Website: "https://xdcmarketplace.com",
      Instagram: "https://instagram.com/xdcmarketplace",
      Twitter: "https://twitter.com/xdcmarketplace",
      Telegram: "https://t.me/xdcmarketplace",
      Reddit: "https://reddit.com/r/xdcmarketplace",
      Discord: "https://discord.gg/xdcmarketplace"
    });
    await settings.save();
    console.log("🎉 Inserted new settings document.");
  } else {
    settings.Twitter = "https://twitter.com/xdcmarketplace_updated";
    settings.Discord = "https://discord.gg/newlink";
    await settings.save();
    console.log("✅ Updated existing settings document.");
  }

  mongoose.disconnect();
}).catch((err) => {
  console.error("❌ MongoDB connection failed:", err);
});
