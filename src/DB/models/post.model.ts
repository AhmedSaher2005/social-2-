import mongoose, { HydratedDocument, Types } from "mongoose";
import { allowEnum ,availabilityEnum} from "../../common/Enum/post.enum";

export interface Ipost {
  content: string;
  attachments: string[];
  createdBy: Types.ObjectId;
  folderId: string;
  tags: Types.ObjectId[];
  likes: Types.ObjectId[];
  allowComments: allowEnum;
  avilability: availabilityEnum;
}
const postSchema = new mongoose.Schema<Ipost>(
  {
    content: {
      type: String,
      trim: true,
      required: function (this:Ipost) {
        return !this?.attachments?.length;
      },
    },
    attachments: {
      type: [String],
    },
    createdBy: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
    },
    tags: {
      type: [Types.ObjectId],
      ref: "User",
    },
    likes: {
      type: [Types.ObjectId],
      ref: "User",
    },
    allowComments: {
      type: String,
      enum:allowEnum,
      default: allowEnum.allow,
    },
    avilability: {
      type: String,
      enum: availabilityEnum,
      default: availabilityEnum.puplic,
      required: true,
    },
  },
  {
    timestamps: true,
    strictQuery: true,
  },
);
const postModel =
  mongoose.models.post || mongoose.model<Ipost>("post", postSchema);
export default postModel;
