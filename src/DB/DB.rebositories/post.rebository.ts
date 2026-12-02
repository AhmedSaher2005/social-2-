import { Model } from "mongoose";
import postModel, { Ipost } from "../models/post.model";
import { DBRebository } from "./db.rebository";

 class UserRebository extends DBRebository<Ipost> {
  constructor(public readonly model: Model<Ipost> = postModel) {
    super(model);
  }
  createUser = async (data: Partial<Ipost>) => {
    return await this.model.create([data]);
  };
}
export default new UserRebository();