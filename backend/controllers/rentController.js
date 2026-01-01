import mongoose from "mongoose";
import Apartment from "../models/Apartment.js";
import RentData from "../models/RentData.js";

export const getRentPerSqft = async (req, res) => {
  try {
    const { query } = req.query;

    let apartment;

    
    if (mongoose.Types.ObjectId.isValid(query)) {
      apartment = await Apartment.findById(query);
    } else {
      apartment = await Apartment.findOne({ address: query });
    }

    if (!apartment) {
      return res.status(404).json({ message: "Apartment not found" });
    }

    const latestRent = await RentData.find({ apartment_id: apartment._id })
      .sort({ date_reported: -1 })
      .limit(1);

    if (!latestRent.length) {
      return res.status(404).json({ message: "No rent data found" });
    }

    const rentPerSqFt =
      latestRent[0].monthly_rent / apartment.square_feet;

    res.json({
      apartment: apartment.address,
      rent_per_sqft: rentPerSqFt.toFixed(2),
      date: latestRent[0].date_reported
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
