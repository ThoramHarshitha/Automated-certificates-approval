const express = require("express");
const router = express.Router();

const certificateController = require("../controllers/certificate.controller");
const authenticate = require("../middleware/auth");
const authorize = require("../middleware/authorize");

router.use(authenticate);

router.post(
  "/apply",
  authorize("STUDENT"),
  certificateController.applyCertificate
);

router.get(
  "/my",
  authorize("STUDENT"),
  certificateController.getMyApplications
);

router.get(
  "/hod/pending",
  authorize("HOD"),
  certificateController.getHodPending
);

router.put(
  "/hod/:id/action",
  authorize("HOD"),
  certificateController.hodAction
);

router.get(
  "/admin/pending",
  authorize("ADMIN"),
  certificateController.getAdminPending
);

router.put(
  "/admin/:id/action",
  authorize("ADMIN"),
  certificateController.adminAction
);

module.exports = router;
