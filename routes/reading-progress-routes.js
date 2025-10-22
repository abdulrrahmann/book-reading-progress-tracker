const express = require("express");
const router = express.Router();
const {
  createReadingProgress,
  getAllReadingProgress,
  getReadingProgress,
  updateReadingProgress,
  deleteReadingProgress,
} = require("../controllers/reading-progress-controllers");

router.route("/").get(getAllReadingProgress).post(createReadingProgress);

router
  .route("/:id")
  .get(getReadingProgress)
  .put(updateReadingProgress)
  .delete(deleteReadingProgress);

module.exports = router;
