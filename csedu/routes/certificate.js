const express = require("express");
const Certificate = require("../models/Certificate");
const auth = require("../middleware/authMiddleware");
const router = express.Router();

// Add certificate (Admin only)
router.post("/add", auth, async (req, res) => {
  const cert = new Certificate(req.body);
  await cert.save();
  res.json(cert);
});

// Verify certificate (Public)
router.get("/verify/:cid", async (req, res) => {
  const cert = await Certificate.findOne({
    certificateId: req.params.cid,
    status: "Active"
  });

  if (!cert) return res.json({ status: "Invalid" });
  res.json({ status: "Verified", cert });
});

// Disable certificate
router.put("/disable/:id", auth, async (req, res) => {
  await Certificate.findByIdAndUpdate(req.params.id, { status: "Inactive" });
  res.json({ msg: "Certificate Disabled" });
});

module.exports = router;
