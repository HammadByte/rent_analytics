import mongoose from "mongoose";
import Apartment from "../models/Apartment.js";
import RentData from "../models/RentData.js";

await mongoose.connect("");

const apt = await Apartment.create({
  address: "123 Main St",
  units: 10,
  square_feet: 5000,
  year_built: 2010
});

await RentData.create({
  apartment_id: apt._id,
  monthly_rent: 12000,
  date_reported: new Date()
});

console.log("Seed complete");
process.exit();
