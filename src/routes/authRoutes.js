const express = require("express");
const { register, login, getAllUsers, deleteUser } = require("../controllers/authController");
const { authenticateUser } = require("../middleware/authMiddleware");

// Create router instance
const router = express.Router();

// Routes

/**
 * @description Route for user registration
 * @route POST /api/auth/v1/register
 * @access Public
 * @body { username, email, password }
 * @returns { message, user } on success
 * @returns { error } on failure
 */
router.post("/register", register);

/**
 * @description Route for user login
 * @route POST /api/auth/v1/login
 * @access Public
 * @body { email, password }
 * @returns { message, token, user } on success
 * @returns { error } on failure
 */
router.post("/login", login);


/**
 * @description Route to get all registered users (Requires Auth)
 * @route GET /api/auth/v1/users
 * @access Private (Requires JWT)
 * @returns { users: [user] } on success
 * @returns { error } on failure
 */
router.get("/users", authenticateUser, getAllUsers);

/**
 * @description Route to delete a user by ID (Requires Auth)
 * @route DELETE /api/auth/v1/users/:userId
 * @access Private (Requires JWT)
 * @param { string } userId - ID of the user to delete
 * @returns { message } on success
 * @returns { error } on failure
 */
router.delete("/users/:userId", authenticateUser, deleteUser);

// Export router
module.exports = router;