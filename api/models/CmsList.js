// models/CmsList.js
import mongoose from 'mongoose'

const cmsSchema = new mongoose.Schema({
  identifier: { type: String, required: true, unique: true },
  title:      { type: String, required: true },
  answer:     { type: String, required: true },
  // … any other fields …
}, { timestamps: true })

export default mongoose.model('CmsList', cmsSchema)
