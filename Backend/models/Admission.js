const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema({
  training: String,
  nameEnglish: String,
  nameHindi: String,
  fatherName: String,
  mobile: String,
  aadhar: String,
  email: String,
  category: String,
  correspondenceAddress: String,
  permanentAddress: String,
  sponsor: String,
  plan: String,
  place: String,
  date: String,

  
  // ✅ EDUCATION OBJECT (ONE LINE STORAGE)
  education: {
    type: Object,
    default: {}
  },

  photo: String,
  signature: String,

  schoolLeaving: String,
  educationDoc: String,
  aadharDoc: String,
  castCert: String,

  documents: {
    type: [String],
    default: []
  }

}, { timestamps: true });

module.exports = mongoose.model("Admission", admissionSchema);