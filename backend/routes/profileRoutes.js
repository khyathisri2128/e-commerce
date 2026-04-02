const express = require("express")
const Buyer = require("../models/Buyer")
const Seller = require("../models/Seller")
const { protect } = require("../middleware/authMiddleware")

const router = express.Router()

const roleConfig = {
    buyer: {
        model: Buyer,
        fields: [
            "name",
            "phone",
            "addressLine1",
            "addressLine2",
            "city",
            "state",
            "postalCode",
            "country",
            "bio"
        ]
    },
    seller: {
        model: Seller,
        fields: [
            "name",
            "phone",
            "storeName",
            "addressLine1",
            "addressLine2",
            "city",
            "state",
            "postalCode",
            "country",
            "bio"
        ]
    }
}

function getRoleConfig(role) {
    return roleConfig[role]
}

function sanitizeProfile(user) {
    return {
        id: user._id,
        role: user.role,
        name: user.name || "",
        email: user.email,
        phone: user.phone || "",
        storeName: user.storeName || "",
        addressLine1: user.addressLine1 || "",
        addressLine2: user.addressLine2 || "",
        city: user.city || "",
        state: user.state || "",
        postalCode: user.postalCode || "",
        country: user.country || "",
        bio: user.bio || "",
        createdAt: user.createdAt || null,
        updatedAt: user.updatedAt || null
    }
}

router.get("/me", protect, async (req, res) => {
    try {
        const config = getRoleConfig(req.user.role)

        if (!config) {
            return res.status(400).json({ message: "Unsupported role" })
        }

        const user = await config.model.findById(req.user._id)
            .select("-password -otp -otpExpiry -refreshToken")

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        return res.status(200).json({ profile: sanitizeProfile(user) })
    } catch (err) {
        console.log("Profile Fetch Error:", err)
        return res.status(500).json({ message: "Unable to fetch profile" })
    }
})

router.put("/me", protect, async (req, res) => {
    try {
        const config = getRoleConfig(req.user.role)

        if (!config) {
            return res.status(400).json({ message: "Unsupported role" })
        }

        const user = await config.model.findById(req.user._id)

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        for (const field of config.fields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                user[field] = typeof req.body[field] === "string"
                    ? req.body[field].trim()
                    : req.body[field]
            }
        }

        await user.save()

        return res.status(200).json({
            message: "Profile updated successfully",
            profile: sanitizeProfile(user)
        })
    } catch (err) {
        console.log("Profile Update Error:", err)
        return res.status(500).json({ message: "Unable to update profile" })
    }
})

module.exports = router
