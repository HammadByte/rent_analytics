import mongoose from "mongoose";

const apartmentSchema = new mongoose.Schema({
  address: { type: String, required: true },
  units: { type: Number, required: true },
  square_feet: { type: Number, required: true },
  year_built: { type: Number, required: true }
});

export default mongoose.model("Apartment", apartmentSchema);
