import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 8,
      select: false, // Don't return password in normal queries
    },

    refreshTokenHash: {
      type: String,
      default: null,
      select: false, // Don't expose the stored refresh-token hash
    },
  },
  {
    timestamps: true,
  }
);

// Hash password before saving a user
userSchema.pre("save", async function () {
  // Don't hash again when unrelated user details are updated
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 12);
});

// Compare a login password with the stored hash
userSchema.methods.comparePassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("auths", userSchema);

export default User;