const mongoose = require("mongoose");

const CertificateSchema = new mongoose.Schema({
  certificateId: String,
  name: String,
  program: String,
  duration: String,
  issueDate: Date,
  status: {
    type: String,
    default: "Active"
  }
});

module.exports = mongoose.model("Certificate", CertificateSchema);
