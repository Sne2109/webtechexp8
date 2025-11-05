const express = require("express");
const router = express.Router();
const {
  addEmployee,
  getEmployees,
  deleteEmployee,
} = require("../controllers/employeeController");

router.post("/employees", addEmployee);
router.get("/employees", getEmployees);
router.delete("/employees/:id", deleteEmployee);

module.exports = router;
