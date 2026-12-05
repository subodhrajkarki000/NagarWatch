import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

const seedUsers = async () => {
  try {
    // Prevent accidental production seeding
    if (process.env.NODE_ENV !== "development") {
      throw new Error(
        "User seeding is only allowed in development"
      );
    }

    const users = [
      {
        name: "Test Municipality Staff",
        email: "staff@example.com",
        password: process.env.SEED_STAFF_PASSWORD,
        role: "municipality_staff",
        isActive: true,
      },
      {
        name: "Test Administrator",
        email: "admin@example.com",
        password: process.env.SEED_ADMIN_PASSWORD,
        role: "admin",
        isActive: true,
      },
    ];

    // Validate passwords before creating accounts
    for (const user of users) {
      if (
        !user.password ||
        user.password.length < 8 ||
        Buffer.byteLength(user.password, "utf8") > 72
      ) {
        throw new Error(
          `Invalid seed password for ${user.email}`
        );
      }
    }

    await connectDB();

    // Restrict seeding to the local project database
    if (
      !["127.0.0.1", "localhost"].includes(
        mongoose.connection.host
      ) ||
      mongoose.connection.name !== "nagarwatch"
    ) {
      throw new Error("Expected local nagarwatch database");
    }

    for (const userData of users) {
      const existingUser = await User.findOne({
        email: userData.email,
      });

      if (existingUser) {
        console.log(
          `Account already exists: ${userData.email}`
        );
        continue;
      }

      const user = await User.create(userData);

      console.log(
        `Account created: ${user.email} (${user.role})`
      );
    }

    console.log("User seeding completed successfully");

  } catch (error) {
    console.error("Seeding error:", error.message);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed");
  }
};

seedUsers();