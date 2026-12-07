/* Saudi-only registration form -> WhatsApp message */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const status = document.getElementById("registrationFormStatus");
  if (!form || !status) return;

  const whatsappNumber = "201146759606";
  const phoneInput = form.elements.namedItem("phone");
  const telegramInput = form.elements.namedItem("telegramUsername");

  // Accept Arabic or Western digits, but store only the 9 Saudi mobile digits.
  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
      const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
      let value = phoneInput.value;
      value = value.replace(/[٠-٩]/g, digit => String(arabicDigits.indexOf(digit)));
      value = value.replace(/[۰-۹]/g, digit => String(persianDigits.indexOf(digit)));
      phoneInput.value = value.replace(/\D/g, "").slice(0, 9);
      phoneInput.setCustomValidity( /^5\d{8}$/.test(phoneInput.value) ? "" : "أدخل رقم جوال سعودي صحيحًا من 9 أرقام يبدأ بالرقم 5.");
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";

    const phone = String(phoneInput?.value || "").trim();
    if (!/^5\d{8}$/.test(phone)) {
      phoneInput?.setCustomValidity("أدخل رقم جوال سعودي صحيحًا من 9 أرقام يبدأ بالرقم 5.");
      form.reportValidity();
      return;
    }
    phoneInput.setCustomValidity("");

    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const fullName = String(data.get("fullName") || "").trim();
    const telegramUsername = String(data.get("telegramUsername") || "").trim();
    const service = String(data.get("service") || "").trim();
    const market = String(data.get("market") || "").trim();
    const fullSaudiPhone = `+966${phone}`;

    const whatsappMessage = [
      "طلب جديد من موقع سهم المهند",
      "------------------------------",
      `الاسم: ${fullName}`,
      `رقم الجوال: ${fullSaudiPhone}`,
      `يوزر تيليجرام: ${telegramUsername || "غير متوفر"}`,
      `الخدمة المطلوبة: ${service}`,
      `السوق محل الاهتمام: ${market}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    const whatsappWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    if (whatsappWindow) {
      status.textContent = "تم تجهيز رسالة الطلب على واتساب. اضغط إرسال داخل واتساب لإيصالها إلينا.";
    } else {
      status.textContent = "تعذر فتح واتساب تلقائيًا. اسمح بالنوافذ المنبثقة أو افتح الرابط التالي لإرسال الطلب.";
      const fallback = document.createElement("a");
      fallback.href = whatsappUrl;
      fallback.target = "_blank";
      fallback.rel = "noopener noreferrer";
      fallback.textContent = "فتح رسالة الطلب على واتساب";
      fallback.className = "contact-whatsapp-fallback";
      status.appendChild(document.createElement("br"));
      status.appendChild(fallback);
    }
  });
});
