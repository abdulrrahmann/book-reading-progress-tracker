const ReadingProgress = require("../models/ReadingProgress");

const createReadingProgress = async (req, res) => {
  try {
    const readingProgressData = { ...req.body, user_id: req.user.userId };

    const readingProgress = await ReadingProgress.create(readingProgressData);
    if (!readingProgress) {
      return res.status(400).json({
        success: false,
        message: "Couldn't create the reading progress!",
      });
    }
    res.status(201).json({
      success: true,
      message: "Reading Progress created successfully!",
      data: readingProgress,
    });
  } catch (e) {
    console.log(e.message);
    res.status(500).json({
      success: false,
      message: "Something went wrong. Error message: " + e.message,
    });
  }
};

const getAllReadingProgress = async (req, res) => {
  try {
    const userId = req.user.userId;
    const readingProgresses = await ReadingProgress.find({ user_id: userId });
    if (!readingProgresses.length) {
      return res.sendStatus(204);
    }
    res.status(200).json({
      success: true,
      data: readingProgresses,
    });
  } catch (e) {
    console.log(e.message);
    res.status(500).json({
      success: false,
      message: "Something went wrong. Error message: " + e.message,
    });
  }
};

const getReadingProgress = async (req, res) => {
  try {
    const userId = req.user.userId;
    const readingProgressId = req.params.id;

    if (!readingProgressId) {
      return res.status(400).json({
        success: false,
        message: "reading progress id must be provided!",
      });
    }
    const readingProgress = await ReadingProgress.findById({
      _id: readingProgressId,
      user_id: userId,
    });
    if (!readingProgress) {
      return res.status(400).json({
        success: false,
        message: `Coldun't find the reading progress with id: ${readingProgressId} Make sure to add the correct one.`,
      });
    }
    res.status(200).json({
      success: true,
      message: `Find the reading progress with id: ${readingProgressId} `,
      data: readingProgress,
    });
  } catch (e) {
    console.log(e.message);
    res.status(500).json({
      success: false,
      message: "Something went wrong. Error message: " + e.message,
    });
  }
};

const updateReadingProgress = async (req, res) => {
  try {
    const userId = req.user.userId;
    const readingProgressId = req.params.id;
    const readingProgressData = req.body;
    if (
      !readingProgressData ||
      !readingProgressData?.book_title ||
      !readingProgressData?.book_author
    ) {
      return res.status(400).json({
        success: false,
        message:
          "reading progress object must be provided with at least those proprties: book_title and book_author. ",
      });
    }
    readingProgressData.user_id = userId;
    if (!readingProgressId) {
      return res.status(400).json({
        success: false,
        message: "reading progress id must be provided!",
      });
    }
    const readingProgress = await ReadingProgress.findByIdAndUpdate(
      {
        _id: readingProgressId,
        user_id: userId,
      },
      readingProgressData
    );
    if (!readingProgress) {
      return res.status(400).json({
        success: false,
        message: `Coludn't update the reading progress with id: ${readingProgressId}. Please try again later`,
      });
    }
    res.status(200).json({
      success: true,
      message: `Reading progress with id: ${readingProgressId} updated successfully!`,
      data: readingProgress,
    });
  } catch (e) {
    console.log(e.message);
    res.status(500).json({
      success: false,
      message: "Something went wrong. Error message: " + e.message,
    });
  }
};

const deleteReadingProgress = async (req, res) => {
  try {
    const userId = req.user.user_id;
    const readingProgressId = req.params.id;
    if (!readingProgressId) {
      return res.status(400).json({
        success: false,
        message: "Reading progress id must be provided!",
      });
    }
    const readingProgress = await ReadingProgress.findByIdAndDelete({
      _id: readingProgressId,
      user_id: userId,
    });
    if (!readingProgress) {
      return res.status(400).json({
        success: false,
        message:
          "Coludn't delete the reading progress. Please try again later!",
      });
    }
    res.status(200).json({
      success: true,
      message: `reading progress with id: ${readingProgressId} deleted successfully!`,
    });
  } catch (e) {
    console.log(e.message);
    res.status(500).json({
      success: false,
      message: "Something went wrong. Error message: " + e.message,
    });
  }
};

module.exports = {
  createReadingProgress,
  getAllReadingProgress,
  getReadingProgress,
  updateReadingProgress,
  deleteReadingProgress,
};
