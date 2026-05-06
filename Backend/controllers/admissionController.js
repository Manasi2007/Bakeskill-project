const Admission = require("../models/Admission");


// ✅ CREATE
exports.createAdmission = async (req, res) => {
  try {
    const data = req.body;

    // ✅ SAFE PARSE
    let educationData = [];
    if (data.education) {
      try {
        educationData = JSON.parse(data.education);
      } catch (err) {
        return res.status(400).json({
          error: "Invalid education format"
        });
      }
    }

    // ✅ REMOVE EMPTY ROWS
    const cleanEducation = educationData.filter(
      (row) =>
        row.exam ||
        row.school ||
        row.year ||
        row.maxMarks ||
        row.obtained ||
        row.division ||
        row.percent
    );

    // ✅ CONVERT TO OBJECT (ONE LINE STORAGE)
    let educationObject = {};

    cleanEducation.forEach((row, index) => {
      const i = index + 1;

      educationObject[`exam${i}`] = row.exam || "";
      educationObject[`school${i}`] = row.school || "";
      educationObject[`year${i}`] = row.year || "";
      educationObject[`maxMarks${i}`] = row.maxMarks || "";
      educationObject[`obtained${i}`] = row.obtained || "";
      educationObject[`division${i}`] = row.division || "";
      educationObject[`percent${i}`] = row.percent || "";
    });

    // ✅ CREATE DOCUMENT (NO ...data)
    const newAdmission = new Admission({
      training: data.training || "",
      nameEnglish: data.nameEnglish || "",
      nameHindi: data.nameHindi || "",
      fatherName: data.fatherName || "",
      mobile: data.mobile || "",
      aadhar: data.aadhar || "",
      email: data.email || "",
      category: data.category || "",
      correspondenceAddress: data.correspondenceAddress || "",
      permanentAddress: data.permanentAddress || "",
      sponsor: data.sponsor || "",
      plan: data.plan || "",
      place: data.place || "",
      date: data.date || "",

      education: educationObject,

      // ✅ FILES
      photo: req.files?.photo?.[0]?.path || null,
      signature: req.files?.signature?.[0]?.path || null,

      schoolLeaving: req.files?.schoolLeaving?.[0]?.path || null,
      educationDoc: req.files?.educationDoc?.[0]?.path || null,
      aadharDoc: req.files?.aadharDoc?.[0]?.path || null,
      castCert: req.files?.castCert?.[0]?.path || null,

      documents: [
        ...(req.files?.documents || []).map(f => f.path),
        req.files?.schoolLeaving?.[0]?.path,
        req.files?.educationDoc?.[0]?.path,
        req.files?.aadharDoc?.[0]?.path,
        req.files?.castCert?.[0]?.path
      ].filter(Boolean)
    });

    const saved = await newAdmission.save();

    res.json({
      success: true,
      message: "✅ Saved successfully",
      data: saved
    });

  } catch (err) {
    console.log("CREATE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};


// ✅ GET ALL
exports.getAllAdmissions = async (req, res) => {
  try {
    const data = await Admission.find().sort({ _id: -1 });

    res.json({
      success: true,
      count: data.length,
      data
    });

  } catch (err) {
    console.log("GET ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};


// ✅ UPDATE (WITH EDUCATION SUPPORT)
exports.updateAdmission = async (req, res) => {
  try {
    const data = req.body;

    let educationObject = {};

    if (data.education) {
      const educationData = JSON.parse(data.education);

      educationData.forEach((row, index) => {
        const i = index + 1;

        educationObject[`exam${i}`] = row.exam || "";
        educationObject[`school${i}`] = row.school || "";
        educationObject[`year${i}`] = row.year || "";
        educationObject[`maxMarks${i}`] = row.maxMarks || "";
        educationObject[`obtained${i}`] = row.obtained || "";
        educationObject[`division${i}`] = row.division || "";
        educationObject[`percent${i}`] = row.percent || "";
      });
    }

    const updated = await Admission.findByIdAndUpdate(
      req.params.id,
      {
        ...data,
        education: educationObject
      },
      { new: true }
    );

    res.json({
      success: true,
      message: "✅ Updated successfully",
      data: updated
    });

  } catch (err) {
    console.log("UPDATE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};


// ✅ DELETE
exports.deleteAdmission = async (req, res) => {
  try {
    const deleted = await Admission.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Not found"
      });
    }

    res.json({
      success: true,
      message: "🗑️ Deleted successfully"
    });

  } catch (err) {
    console.log("DELETE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};