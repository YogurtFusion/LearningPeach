import { asyncHandler } from "../utils/asyncHandeler.js";

const registerUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    message: "Chai or code",
  });
});

export { registerUser };
