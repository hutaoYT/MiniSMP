const packages = document.querySelectorAll(".package");
const carriers = document.querySelectorAll(".carrier");

const seriInput = document.getElementById("seri");
const transactionInput = document.getElementById("transactionCode");

const submitButton = document.getElementById("submitButton");
const statusText = document.getElementById("status");

const selectedPackageText =
    document.getElementById("selectedPackage");

const selectedCarrierText =
    document.getElementById("selectedCarrier");


let selectedPackage = "VIP";
let selectedCarrier = "Viettel";


// ============================
// CHỌN GÓI DONATE
// ============================

packages.forEach((button) => {

    button.addEventListener("click", () => {

        packages.forEach((item) => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedPackage =
            button.dataset.package;

        selectedPackageText.textContent =
            selectedPackage;
    });

});


// ============================
// CHỌN NHÀ MẠNG
// ============================

carriers.forEach((button) => {

    button.addEventListener("click", () => {

        carriers.forEach((item) => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedCarrier =
            button.dataset.carrier;

        selectedCarrierText.textContent =
            selectedCarrier;
    });

});


// ============================
// COPY IP
// ============================

function copyIP() {

    const ip =
        document.getElementById("serverIP").innerText;

    navigator.clipboard.writeText(ip);

    alert(
        "✅ Đã copy IP server!"
    );
}


// ============================
// GỬI DONATE
// ============================

async function submitDonate() {

    const seri =
        seriInput.value.trim();

    const transactionCode =
        transactionInput.value.trim();


    statusText.className = "";
    statusText.textContent = "";


    if (!seri || !transactionCode) {

        statusText.className = "error";

        statusText.textContent =
            "❌ Vui lòng nhập đầy đủ Seri và mã giao dịch.";

        return;
    }


    submitButton.disabled = true;

    submitButton.textContent =
        "ĐANG GỬI...";


    try {

        const response =
            await fetch("/api/donate", {

                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    packageName:
                        selectedPackage,

                    carrier:
                        selectedCarrier,

                    seri:
                        seri,

                    transactionCode:
                        transactionCode

                })

            });


        const result =
            await response.json();


        if (
            !response.ok ||
            !result.success
        ) {

            throw new Error(
                result.message ||
                "Lỗi không xác định"
            );

        }


        statusText.className =
            "success";

        statusText.textContent =
            "✅ Đã gửi yêu cầu. Staff sẽ kiểm tra giao dịch.";


        seriInput.value = "";

        transactionInput.value = "";


    } catch (error) {

        console.error(error);

        statusText.className =
            "error";

        statusText.textContent =
            "❌ Không thể gửi yêu cầu. Hãy thử lại.";

    } finally {

        submitButton.disabled = false;

        submitButton.textContent =
            "TIẾP TỤC";

    }

}


// ============================
// NÚT TIẾP TỤC
// ============================

submitButton.addEventListener(
    "click",
    submitDonate
);


// ============================
// NHẤN ENTER
// ============================

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Enter"
        ) {

            submitDonate();

        }

    }
);