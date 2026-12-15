import { Router } from "express";
import {profileLimiter} from "../utils/ratelimit.js"
import {authenticate} from "../middleware/auth.middleware.js";
import {authorize} from "../middleware/role.middleware.js";
import {validate} from "../middleware/validate.middleware.js";
import {verifyOrigin} from "../middleware/csrf.middleware.js";
import {updateProfileSchema} from "../validations/user.schema.js";
import {getProfile,updateProfile,getDashboard,getAllUsers,getUserById,} from "../controllers/user.controller.js";

const router = Router();

// Authenticate all user routes
router.use(authenticate);

// GET PROFILE
router.get(
    "/profile",
    authorize("USER", "ADMIN"),
    getProfile
);

// UPDATE PROFILE
router.patch(
    "/profile",
    verifyOrigin,
    authorize("USER", "ADMIN"),
    profileLimiter,
    validate(updateProfileSchema),
    updateProfile
);

// USER DASHBOARD
router.get(
    "/dashboard",
    authorize("USER", "ADMIN"),
    getDashboard
);

// ADMIN - GET ALL USERS
router.get(
    "/",
    authorize("ADMIN"),
    getAllUsers
);

// ADMIN - GET USER BY ID
router.get(
    "/:id",
    authorize("ADMIN"),
    getUserById
);

export default router;