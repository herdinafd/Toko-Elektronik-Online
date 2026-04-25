const express = require("express");
const router = express.Router();

const { exportPDF } = require("../utils/exportPDF");
const { exportXLSX } = require("../utils/exportXLSX");

router.get("/pdf", exportPDF);
router.get("/xlsx", exportXLSX);

module.exports = router;