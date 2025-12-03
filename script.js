const input = document.getElementById("text-input");
const generateBtn = document.getElementById("generate-btn");
const qrContainer = document.getElementById("qrcode");
const qrWrapper = document.getElementById("qr-container");
const downloadLink = document.getElementById("download-link");

let qrcode = null;

function generateQR() {
  const value = input.value.trim();
  if (!value) {
    // نمایش پیام خطای زیبا
    input.style.borderColor = "#ff6b6b";
    input.focus();
    setTimeout(() => {
      input.style.borderColor = "#e0e0e0";
    }, 2000);
    return;
  }

  // پاک کردن QR قبلی و ساخت جدید
  qrContainer.innerHTML = "";
  qrWrapper.classList.add("has-qr");
  
  qrcode = new QRCode(qrContainer, {
    text: value,
    width: 256,
    height: 256,
    correctLevel: QRCode.CorrectLevel.H,
    colorDark: "#667eea",
    colorLight: "#ffffff"
  });

  // کمی صبر می‌کنیم تا تصویر ساخته شود، بعد لینک دانلود را ست می‌کنیم
  setTimeout(() => {
    const img = qrContainer.querySelector("img") || qrContainer.querySelector("canvas");
    if (!img) return;

    let dataURL;
    if (img.tagName.toLowerCase() === "img") {
      dataURL = img.src;
    } else {
      dataURL = img.toDataURL("image/png");
    }

    downloadLink.href = dataURL;
    downloadLink.classList.add("show");
  }, 300);
}

generateBtn.addEventListener("click", generateQR);

// با زدن Enter هم QR ساخته شود
input.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    generateQR();
  }
});

// انیمیشن فوکوس روی input
input.addEventListener("focus", function() {
  this.parentElement.style.transform = "scale(1.02)";
});

input.addEventListener("blur", function() {
  this.parentElement.style.transform = "scale(1)";
});

