#!/usr/bin/env node
/**
 * SMTP Connection Test Script
 * Run this to test your SMTP configuration before using the full app
 *
 * Usage: node test-smtp.js
 */

require("dotenv").config();
const nodemailer = require("nodemailer");

console.log("=".repeat(60));
console.log("SMTP Configuration Test");
console.log("=".repeat(60));
console.log();

// Display configuration (hide password)
console.log("Configuration:");
console.log(`  SMTP_HOST: ${process.env.SMTP_HOST || "NOT SET"}`);
console.log(`  SMTP_PORT: ${process.env.SMTP_PORT || "NOT SET"}`);
console.log(`  SMTP_SECURE: ${process.env.SMTP_SECURE || "NOT SET"}`);
console.log(`  SMTP_USER: ${process.env.SMTP_USER || "NOT SET"}`);
console.log(
  `  SMTP_PASS: ${
    process.env.SMTP_PASS ? "***" + process.env.SMTP_PASS.slice(-4) : "NOT SET"
  }`
);
console.log();

// Validate configuration
if (
  !process.env.SMTP_HOST ||
  !process.env.SMTP_USER ||
  !process.env.SMTP_PASS
) {
  console.error("❌ Error: Missing required SMTP configuration!");
  console.error("   Please check your .env file in the backend folder.");
  process.exit(1);
}

const port = parseInt(process.env.SMTP_PORT || "587");
const secure = process.env.SMTP_SECURE === "true";

console.log("Recommended settings based on your port:");
if (port === 465) {
  console.log(`  Port 465 → SMTP_SECURE should be: true`);
  console.log(
    `  Your setting: ${secure ? "✓ Correct" : "✗ WRONG - Change to true"}`
  );
} else if (port === 587) {
  console.log(`  Port 587 → SMTP_SECURE should be: false`);
  console.log(
    `  Your setting: ${secure ? "✗ WRONG - Change to false" : "✓ Correct"}`
  );
}
console.log();

// Create transporter
console.log("Creating SMTP transporter...");
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: port,
  secure: secure,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000,
  tls: {
    rejectUnauthorized: process.env.SMTP_REJECT_UNAUTHORIZED !== "false",
    minVersion: "TLSv1.2",
  },
  logger: true,
  debug: true,
});

console.log();
console.log("Testing connection...");
console.log("(This may take up to 20 seconds)");
console.log();

// Test connection
transporter.verify(function (error, success) {
  console.log();
  console.log("=".repeat(60));

  if (error) {
    console.error("❌ SMTP Connection FAILED!");
    console.error();
    console.error("Error details:");
    console.error(`  ${error.message}`);
    console.error();

    // Provide specific troubleshooting based on error
    if (
      error.message.includes("ETIMEDOUT") ||
      error.message.includes("timeout")
    ) {
      console.error("🔍 Troubleshooting Connection Timeout:");
      console.error("  1. Check if your firewall is blocking the SMTP port");
      console.error(
        "  2. Try a different port (587 instead of 465, or vice versa)"
      );
      console.error("  3. Verify you have internet connectivity");
      console.error("  4. Your ISP might be blocking SMTP ports");
      console.error("  5. Try using a VPN");
      console.error();
      console.error("  Quick test:");
      console.error(`    - Try: SMTP_PORT=587 and SMTP_SECURE=false`);
      console.error(`    - Or:  SMTP_PORT=465 and SMTP_SECURE=true`);
    } else if (
      error.message.includes("authentication") ||
      error.message.includes("Invalid login")
    ) {
      console.error("🔍 Troubleshooting Authentication:");
      console.error("  1. Verify your email and password are correct");
      console.error(
        "  2. For Gmail, use an App Password (not your regular password)"
      );
      console.error("  3. Enable 'Less secure app access' if available");
      console.error("  4. Check if 2FA is enabled and requires special setup");
    } else if (error.message.includes("ENOTFOUND")) {
      console.error("🔍 Troubleshooting Host Not Found:");
      console.error("  1. Check SMTP_HOST spelling");
      console.error("  2. Verify you have internet connectivity");
      console.error("  3. Try using a different DNS server");
    }

    console.error();
    console.error("See SMTP_TROUBLESHOOTING.md for more detailed help");
    console.error("=".repeat(60));
    process.exit(1);
  } else {
    console.log("✅ SMTP Connection SUCCESSFUL!");
    console.log();
    console.log("Your SMTP configuration is working correctly.");
    console.log("You can now use the application to send emails.");
    console.log("=".repeat(60));
    process.exit(0);
  }
});

// Set timeout
setTimeout(() => {
  console.error();
  console.error("=".repeat(60));
  console.error("❌ Connection test timed out after 30 seconds");
  console.error();
  console.error("This usually means:");
  console.error("  1. Your firewall is blocking the connection");
  console.error("  2. The SMTP server is unreachable from your network");
  console.error("  3. The port number is incorrect");
  console.error();
  console.error("Try running this test from a different network or with a VPN");
  console.error("=".repeat(60));
  process.exit(1);
}, 30000);
