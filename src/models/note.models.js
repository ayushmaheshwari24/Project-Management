import mongoose, { Schema } from "mongoose";

const projectNoteSchema = newSchema(
  {
    project: {
      type: Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }, 
);

export const PojectNote = mongoose.model("ProjectNote", projectNoteSchema);
