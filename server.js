async function sendDiscordNotification(message) {
    try {
        const response = await fetch("/api/discord", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Discord request failed");
        }

        return data;
    } catch (error) {
        console.error("Discord error:", error);
        throw error;
    }
}

// Test kết nối Discord
async function testDiscord() {
    try {
        await sendDiscordNotification(
            "🟢 MiniSMP Web đang hoạt động!"
        );

        console.log("Đã gửi thông báo Discord!");
    } catch (error) {
        console.error("Không gửi được Discord:", error);
    }
}
