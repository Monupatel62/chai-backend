import mongoose, {Schema} from "mongoose";

const videoSchema = new Schema(
    {
        videoFile: { 
            type: String, //cloudinary link
            required: true 
        },
        thumbnail: {
            type: String,
            required: true
        },
        title: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        views: {
            type: Number,
            required: true,
            default: 0

        },
        ispublished: {
            type: Boolean,
            required: true,
            default: false
        },owner:{
            type: Schema.Types.objectId,
            ref: "user",
            required: true
        }


},{timestamps: true});


export const video = mongoose.model("video", videoSchema);