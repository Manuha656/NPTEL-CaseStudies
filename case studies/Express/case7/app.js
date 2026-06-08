const express = require("express");
const { validationResult } = require("express-validator");
const applicationValidation = require("./validators/applicationValidator");

const app = express();
app.use(express.json());

app.post("/apply", applicationValidation, (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array()
    });
  }

  res.json({ status: "Application received!" });
});

app.listen(3000, () => {
  console.log("Admissions system running on port 3000");
});
