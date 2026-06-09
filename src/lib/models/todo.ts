import mongoose, { Schema, Document, Model } from "mongoose";

export interface TODO extends Document {
  title: string;
  completed: boolean;
}

const todoSchema: Schema<TODO> = new Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a title for the todo"],
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

export const Todo: Model<TODO> =
  mongoose.models.Todo || mongoose.model<TODO>("Todo", todoSchema);
