#!/usr/bin/env node
/**
 * SMTP Connection Troubleshooter
 * Tests different ports and configurations
 */

require("dotenv").config();
const nodemailer = require("nodemailer");

console.log("=".repeat(60));
console.log("SMTP Connection Troubleshooter");
console.log("=".repeat(60));
console.log();

// Get configuration
const host = process.env.SMTP_HOST || "smtp.gmail.com";
const user = process.env.SMTP_USER;
const pass = process.env.SMTP_PASS;

console.log("Current Configuration:");
console.log(`  SMTP_HOST: ${host}`);
console.log(`  SMTP_PORT: ${process.env.SMTP_PORT || "587"}`);
console.log(`  SMTP_SECURE: ${process.env.SMTP_SECURE || "false"}`);
console.log(`  SMTP_USER: ${user || "NOT SET"}`);
console.log(`  SMTP_PASS: ${pass ? "***" + pass.slice(-4) : "NOT SET"}`);
console.log();

if (!user || !pass) {
  console.error("❌ Error: SMTP_USER and SMTP_PASS must be set in .env file");
  process.exit(1);
}

// Test configurations to try
const configs = [
  {
    name: "Port 587 (STARTTLS)",
    port: 587,
    secure: false,
  },
  {
    name: "Port 465 (SSL/TLS)",
    port: 465,
    secure: true,
  },
  {
    name: "Port 587 with TLS ignore",
    port: 587,
    secure: false,
    rejectUnauthorized: false,
  },
  {
    name: "Port 465 with TLS ignore",
    port: 465,
    secure: true,
    rejectUnauthorized: false,
  },
];

async function testConfig(config) {
  console.log(`\nTesting: ${config.name}`);
  console.log("-".repeat(60));

  const transportConfig = {
    host: host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: user,
      pass: pass,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  };

  if (config.rejectUnauthorized === false) {
    transportConfig.tls = {
      rejectUnauthorized: false,
      minVersion: "TLSv1",
    };
  }

  const transporter = nodemailer.createTransport(transportConfig);

  try {
    console.log(`  Connecting to ${host}:${config.port}...`);
    await transporter.verify();
    console.log(`  ✅ SUCCESS! This configuration works!`);
    console.log();
    console.log(`  Use these settings in your .env:`);
    console.log(`  SMTP_HOST=${host}`);
    console.log(`  SMTP_PORT=${config.port}`);
    console.log(`  SMTP_SECURE=${config.secure}`);
    if (config.rejectUnauthorized === false) {
      console.log(`  SMTP_REJECT_UNAUTHORIZED=false`);
    }
    return true;
  } catch (error) {
    console.log(`  ❌ FAILED: ${error.message}`);

    // Provide specific help based on error
    if (error.code === "ECONNREFUSED") {
      console.log(`  → Port ${config.port} is refused/blocked`);
    } else if (error.code === "ETIMEDOUT") {
      console.log(`  → Connection timeout - port likely blocked by firewall`);
    } else if (error.code === "ENOTFOUND") {
      console.log(`  → Host not found - check SMTP_HOST`);
    } else if (error.message.includes("authentication")) {
      console.log(`  → Authentication failed - check credentials`);
    }
    return false;
  }
}

async function runTests() {
  console.log("=".repeat(60));
  console.log("Starting tests...");
  console.log("=".repeat(60));

  let successFound = false;

  for (const config of configs) {
    const success = await testConfig(config);
    if (success && !successFound) {
      successFound = true;
      break; // Stop after first success
    }
  }

  console.log();
  console.log("=".repeat(60));

  if (successFound) {
    console.log("✅ SOLUTION FOUND!");
    console.log("Update your .env file with the settings shown above.");
    console.log("Then restart your backend: npm start");
  } else {
    console.log("❌ ALL TESTS FAILED");
    console.log();
    console.log("Possible reasons:");
    console.log("1. SMTP credentials are incorrect");
    console.log("2. Your network/ISP blocks all SMTP ports");
    console.log("3. You're behind a corporate firewall");
    console.log("4. Gmail requires App Password (not regular password)");
    console.log();
    console.log("Recommended solutions:");
    console.log("→ Try from a different network (mobile hotspot)");
    console.log("→ For Gmail: Use App Password from");
    console.log("  https://myaccount.google.com/apppasswords");
    console.log("→ Consider using API services (SendGrid, Postmark)");
    console.log("  See EMAIL_SERVICE_OPTIONS.md");
  }

  console.log("=".repeat(60));
}

runTests().catch((error) => {
  console.error("\n❌ Test error:", error.message);
  process.exit(1);
});
