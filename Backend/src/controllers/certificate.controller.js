const CertificateApplication = require("../models/CertificateApplication");

/**
 * STUDENT – Apply
 */
exports.applyCertificate = async (req, res) => {
  try {
    const { title, description, certificateType, department } = req.body;

    const application = await CertificateApplication.create({
      studentId: req.user.id,
      title,
      description,
      certificateType,
      department,
      status: "PENDING"
    });

    res.status(201).json({
      success: true,
      message: "Certificate application submitted",
      data: application
    });
  } catch (error) {
    console.error("APPLY ERROR:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * STUDENT – View own applications
 */
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await CertificateApplication.find({
      studentId: req.user.id
    }).sort({ createdAt: -1 });

    res.json({ success: true, data: applications });
  } catch (error) {
    console.error("MY APPLICATIONS ERROR:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * HOD – View pending applications
 */
exports.getHodPending = async (req, res) => {
  try {
    const applications = await CertificateApplication.find({
      department: req.user.department,
      status: "PENDING"
    });

    res.json({ success: true, data: applications });
  } catch (error) {
    console.error("HOD PENDING ERROR:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * HOD – Approve / Reject
 */
exports.hodAction = async (req, res) => {
  try {
    const { action, remark } = req.body;

    if (!["APPROVE", "REJECT"].includes(action)) {
      return res.status(400).json({
        success: false,
        message: "Invalid action. Use APPROVE or REJECT"
      });
    }

    const application = await CertificateApplication.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found" });
    }

    if (application.status !== "PENDING") {
      return res.status(400).json({
        success: false,
        message: "Only pending applications can be processed by HOD"
      });
    }

    application.status = action === "APPROVE" ? "HOD_APPROVED" : "REJECTED";
    application.hodRemark = remark || "";
    application.hodActionBy = req.user.id;
    application.hodActionAt = new Date();

    await application.save();

    res.json({ success: true, message: "Action completed", data: application });
  } catch (error) {
    console.error("HOD ACTION ERROR:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * ADMIN – View HOD approved applications
 */
exports.getAdminPending = async (req, res) => {
  try {
    const applications = await CertificateApplication.find({
      status: "HOD_APPROVED"
    }).sort({ createdAt: -1 });

    res.json({ success: true, data: applications });
  } catch (error) {
    console.error("ADMIN PENDING ERROR:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * ADMIN – Final approval / rejection
 */
exports.adminAction = async (req, res) => {
  try {
    const { action } = req.body;

    if (!["APPROVE", "REJECT"].includes(action)) {
      return res.status(400).json({
        success: false,
        message: "Invalid action. Use APPROVE or REJECT"
      });
    }

    const application = await CertificateApplication.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ success: false, message: "Application not found" });
    }

    if (application.status !== "HOD_APPROVED") {
      return res.status(400).json({
        success: false,
        message: "Only HOD approved applications can be processed by Admin"
      });
    }

    application.status = action === "APPROVE" ? "APPROVED" : "REJECTED";
    application.adminActionBy = req.user.id;
    application.adminActionAt = new Date();

    await application.save();

    res.json({
      success: true,
      message: "Final decision recorded",
      data: application
    });
  } catch (error) {
    console.error("ADMIN ACTION ERROR:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
