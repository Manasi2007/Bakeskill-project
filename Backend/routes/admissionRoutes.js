const express = require("express");
const router = express.Router();
const multer = require("multer");

const controller = require("../controllers/admissionController");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

router.post(
  "/",
  upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "signature", maxCount: 1 },
    { name: "schoolLeaving", maxCount: 1 },
    { name: "educationDoc", maxCount: 1 },
    { name: "aadharDoc", maxCount: 1 },
    { name: "castCert", maxCount: 1 },
    { name: "documents", maxCount: 10 }
  ]),
  controller.createAdmission
);

router.get("/", controller.getAllAdmissions);
router.put("/:id", controller.updateAdmission);
router.delete("/:id", controller.deleteAdmission);

module.exports = router;