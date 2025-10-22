const mongoose = require("mongoose");

const ReadingProgressSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    book_title: {
      type: String,
      required: true,
    },
    book_author: {
      type: String,
      required: true,
    },
    book_isbn: {
      type: String,
      required: false,
    },
    book_description: {
      type: String,
      required: false,
    },
    book_genre: {
      type: String,
      required: false,
    },
    book_published_date: {
      type: Date,
      required: false,
    },
    book_total_pages: {
      type: Number,
      requried: false,
    },
    book_language: {
      type: String,
      requried: false,
      default: "English",
    },
    current_page: {
      type: Number,
      required: true,
      default: 0,
      validate: {
        validator: function (value) {
          return value <= this.book_total_pages;
        },
        message: "Current page cann't be greator than total pages!",
      },
    },
    start_date: {
      type: Date,
      required: false,
    },
    end_date: {
      type: Date,
      required: false,
      validate: {
        validator: function (value) {
          return !value || value >= this.start_date;
        },
        message: "End date cann't be before start date!",
      },
    },
    last_read_date: {
      type: Date,
      required: false,
      validate: {
        validator: function (value) {
          return !value || value >= this.start_date;
        },
        message: "Last read date cann't be before start date!",
      },
    },
    reading_time_in_minutes: {
      type: Number,
      required: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ReadingProgress", ReadingProgressSchema);
