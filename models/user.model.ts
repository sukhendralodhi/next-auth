import { HydratedDocument, Schema, model, models } from "mongoose";
import bcrypt from "bcryptjs";

export interface MyUser {
    name: string;
    email: string;
    password: string;
    role: "user" | "admin";
    createdAt: Date;
    updatedAt: Date;
}

export type MyUserDocument = HydratedDocument<MyUser>;

const userSchema = new Schema<MyUser>(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user",
        },
    },
    { timestamps: true }
);

userSchema.pre("save", async function () {
    const user = this as HydratedDocument<MyUser>;
    if (!user.isModified("password")) return;
    user.password = await bcrypt.hash(user.password, 10);
});

userSchema.set("toJSON", {
    transform: (_doc, ret) => {
        delete (ret as any).password;
        return ret;
    },
});

const User = models.User || model<MyUser>("User", userSchema);
export default User;