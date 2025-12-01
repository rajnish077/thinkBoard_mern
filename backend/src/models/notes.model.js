import mongoose from "mongoose";

// 1> You need to Create a schema
// 2> You would Create a Model based off of that schema

// Create a Schema:
const notesSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true } //CreatedAt, UpdatedAt Bydefault options given by mongoose Schema
);

// Model Based of that schema:
const Note = mongoose.model("Note", notesSchema);

export default Note;
