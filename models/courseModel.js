import mongoose from "mongoose";
const Schema = mongoose.Schema;

const courseSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  imgURL: {
    type: String,
    required: true,
  },
});

export const courseModel = mongoose.model("course-courses", courseSchema);

// module.exports = {
//   courseModel,
// };
