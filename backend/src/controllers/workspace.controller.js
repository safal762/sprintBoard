import { asyncHandeler } from "../utils/asyncHandeler.js";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";
import { Workspace } from "../models/workspace.model.js";
import { User } from "../models/user.model.js";

const createWorkspace = asyncHandeler(async (req, res) => {
  const { workspace, description } = req.body;

  const clerkId = req.auth().userId;

  const user = await User.findOne({ clerkId });

  if (!user) {
    throw new apiError(404, "User not found");
  }

  // Generate workspace initials
  const words = workspace.trim().split(/\s+/);

  const initials =
    words.length > 1
      ? `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
      : words[0].slice(0, 2).toUpperCase();

  // Generate random background color
  const hex = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }

  // Create workspace
  const workSpace = await Workspace.create({
    workspace,
    description,
    owner: user._id,
    initials,
    color,
  });

  if (!workSpace) {
    throw new apiError(
      500,
      "Something went wrong while creating the workspace",
    );
  }

  return res
    .status(201)
    .json(new apiResponse(201, "Workspace successfully created", workSpace));
});

export { createWorkspace };
