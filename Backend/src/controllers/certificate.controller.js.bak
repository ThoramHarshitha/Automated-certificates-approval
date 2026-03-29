const mongoose = require("mongoose");

const certificateApplicationSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: String,
    certificateType: {
      type: String,
      required: true
    },
    department: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ["PENDING", "HOD_APPROVED", "APPROVED", "REJECTED"], // 🔥 MUST INCLUDE APPROVED
      default: "PENDING"
    },
    hodRemark: String,
    hodActionBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    hodActionAt: Date,
    adminActionBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    adminActionAt: Date
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "CertificateApplication",
  certificateApplicationSchema
);
