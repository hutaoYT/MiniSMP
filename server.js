const express = require("express");
const path = require("path");

const app = express();

// Render sẽ tự cung cấp PORT
const PORT = process.env.PORT || 3000;

// Webhook Discord lấy từ Environment Variable
const DISCORD_WEBHOOK = process.env.DISCORD_WEBHOOK || "";

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve website
app.use(express.static(path.join(__dirname, "public")));

// Trang chủ
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Health check cho Render
app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        website: "MiniSMP",
        uptime: process.uptime()
    });
});

// Test Discord webhook
app.get("/api/discord-test", async (req, res) => {
    if (!DISCORD_WEBHOOK) {
        return res.status(500).json({
            success: false,
            message: "Chưa cấu hình DISCORD_WEBHOOK"
        });
    }

    try {
        const response = await fetch(DISCORD_WEBHOOK, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                content: "🟢 MiniSMP Web đã kết nối Discord thành công!"
            })
        });

        if (!response.ok) {
            const text = await response.text();

            return res.status(500).json({
                success: false,
                message: "Discord webhook lỗi",
                error: text
            });
        }

        res.json({
            success: true,
            message: "Đã gửi tin nhắn tới Discord!"
        });

    } catch (error) {
        console.error("Discord error:", error);

        res.status(500).json({
            success: false,
            message: "Không thể kết nối Discord"
        });
    }
});

// API gửi thông báo Discord
app.post("/api/discord", async (req, res) => {
    if (!DISCORD_WEBHOOK) {
        return res.status(500).json({
            success: false,
            message: "Chưa cấu hình DISCORD_WEBHOOK"
        });
    }

    const { message } = req.body;

    if (!message) {
        return res.status(400).json({
            success: false,
            message: "Thiếu message"
        });
    }

    try {
        const response = await fetch(DISCORD_WEBHOOK, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                content: String(message).slice(0, 2000)
            })
        });

        if (!response.ok) {
            const text = await response.text();

            return res.status(500).json({
                success: false,
                message: "Discord từ chối request",
                error: text
            });
        }

        res.json({
            success: true
        });

    } catch (error) {
        console.error("Discord webhook error:", error);

        res.status(500).json({
            success: false,
            message: "Lỗi kết nối Discord"
        });
    }
});

// 404
app.use((req, res) => {
    res.status(404).send("404 - Không tìm thấy trang");
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
});

// Chạy server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`MiniSMP đang chạy tại port ${PORT}`);
});
