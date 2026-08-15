const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// =====================================
// DÁN WEBHOOK DISCORD CỦA MÀY VÀO ĐÂY
// =====================================

const DISCORD_WEBHOOK = "https://discord.com/api/webhooks/1537844579716309043/LzIglaxzUkcjMsqk7d14HvcEf8sqxUwRl5p0JuGsdKxVTcpY7PWCZHJ9GwXxammHzrtj";

// =====================================
// WEBSITE
// =====================================

app.use(express.json());

app.use(
    express.static(
        path.join(__dirname, "public")
    )
);

app.get("/", (req, res) => {
    res.sendFile(
        path.join(
            __dirname,
            "public",
            "index.html"
        )
    );
});


// =====================================
// DONATE API
// =====================================

app.post("/api/donate", async (req, res) => {

    try {

        const {
            packageName,
            carrier,
            seri,
            transactionCode
        } = req.body;


        // Kiểm tra dữ liệu
        if (
            !seri ||
            !transactionCode
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "Thiếu Seri hoặc mã giao dịch."
            });

        }


        // Kiểm tra webhook
        if (
            DISCORD_WEBHOOK ===
            "WEBHOOK_MOI_CUA_MAY"
        ) {

            return res.status(500).json({
                success: false,
                message:
                    "Chưa cài Discord Webhook."
            });

        }


        // =====================================
        // NỘI DUNG GỬI DISCORD
        // =====================================

        const discordMessage = {

            username:
                "MiniSMP Donate",

            embeds: [

                {

                    title:
                        "💎 DONATE MỚI",

                    color:
                        5793266,

                    fields: [

                        {
                            name:
                                "🎁 Gói Donate",

                            value:
                                String(
                                    packageName ||
                                    "Không xác định"
                                ),

                            inline: true
                        },


                        {
                            name:
                                "📱 Nhà mạng",

                            value:
                                String(
                                    carrier ||
                                    "Không xác định"
                                ),

                            inline: true
                        },


                        {
                            name:
                                "🔢 Seri",

                            value:
                                String(seri),

                            inline: false
                        },


                        {
                            name:
                                "🧾 Mã giao dịch",

                            value:
                                String(
                                    transactionCode
                                ),

                            inline: false
                        }

                    ],


                    footer: {

                        text:
                            "MiniSMP Donate System"

                    },


                    timestamp:
                        new Date().toISOString()

                }

            ]

        };


        // =====================================
        // GỬI SANG DISCORD
        // =====================================

        const response =
            await fetch(
                DISCORD_WEBHOOK,
                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body:
                        JSON.stringify(
                            discordMessage
                        )

                }
            );


        if (!response.ok) {

            throw new Error(
                `Discord HTTP ${response.status}`
            );

        }


        // =====================================
        // TRẢ KẾT QUẢ CHO WEBSITE
        // =====================================

        res.json({

            success: true,

            message:
                "Đã gửi yêu cầu."

        });


    } catch (error) {

        console.error(
            "Lỗi:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Không thể gửi yêu cầu."

        });

    }

});


// =====================================
// START SERVER
// =====================================

app.listen(
    PORT,
    () => {

        console.log(
            `MiniSMP đang chạy tại http://localhost:${PORT}`
        );

    }
);