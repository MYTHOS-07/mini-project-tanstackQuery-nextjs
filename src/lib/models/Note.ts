// import mongoose, { Schema, Document, Model } from "mongoose";

// export interface INote extends Document {
//   title: string;
//   content: string;
// }

// const noteSchema: Schema<INote> = new Schema(
//   {
//     title: {
//       type: String,
//       required: true,
//     },
//     content: {
//       type: String,
//       required: true,
//     },
//   },
//   { timestamps: true },
// );

// export const Note: Model<INote> =
//   mongoose.models.Note || mongoose.model<INote>("Note", noteSchema);
