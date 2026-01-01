import mongoose from "mongoose";

const rentDataSchema = new mongoose.Schema({
  apartment_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Apartment",
    required: true
  },
  monthly_rent: { type: Number, required: true },
  date_reported: { type: Date, required: true }
});

export default mongoose.model("RentData", rentDataSchema);
