import mongoose, { Schema } from "mongoose";

const CommandSchema = new Schema({
  deviceId: { type: String, required: true, unique: true },
  led1: { type: Boolean, default: false },
  led2: { type: Boolean, default: false },
  led3: { type: Boolean, default: false },
  led4: { type: Boolean, default: false },
  buzzer: { type: Boolean, default: false },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.DeviceCommand ||
  mongoose.model("DeviceCommand", CommandSchema);
