const express = require("express");
const app = express();

const logDischargeRequest = require("./middlewares/logDischargeRequest");
const doctorSignoffCheck = require("./middlewares/doctorSignoffCheck");
const pharmacyReview = require("./middlewares/pharmacyReview");
const insuranceApprovalCheck = require("./middlewares/insuranceApprovalCheck");
const followupCheck = require("./middlewares/followupCheck");
const errorHandler = require("./middlewares/errorHandler");

app.use(express.json());
app.use(logDischargeRequest);

app.post(
  "/discharge",
  doctorSignoffCheck,
  pharmacyReview,
  insuranceApprovalCheck,
  followupCheck,
  (req, res) => {
    req.dischargeLog.push({
      step: "dischargeComplete",
      time: new Date().toISOString()
    });

    res.json({
      status: "Discharge complete",
      patient: req.body.patientName,
      log: req.dischargeLog
    });
  }
);

app.use(errorHandler);

app.listen(3000, () => {
  console.log("Hospital system running on port 3000");
});
