/* SAHM AL-MOHAND: Contact form -> Google Sheets -> WhatsApp / Telegram */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const status = document.getElementById("registrationFormStatus");
  if (!form || !status) return;

  const APPS_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbyodYYly9fyKlczbmW62HT6WHzs_MDRawSAd0KOrTkqIalpgIo5ygBI0TvJJ1SZ52nReQ/exec";

  const WHATSAPP_NUMBER = "201146759606";
  const TELEGRAM_URL = "https://t.me/+201146759606";

  const phoneInput = form.elements.namedItem("phone");
  const submitButton = form.querySelector('[type="submit"]');
  const directLinks = document.querySelectorAll(".direct-register-link");

  let savedPayload = null;
  let isSaving = false;

  // Add the two direct actions without changing the existing form design.
  const actionRow = document.createElement("div");
  actionRow.className = "contact-submit-row contact-sheet-actions";
  actionRow.hidden = false;

  const whatsappButton = document.createElement("button");
  whatsappButton.type = "button";
  whatsappButton.className = "contact-submit";
  whatsappButton.textContent = "تسجيل وفتح واتساب";

  const telegramButton = document.createElement("button");
  telegramButton.type = "button";
  telegramButton.className = "contact-submit";
  telegramButton.textContent = "تسجيل وفتح تيليجرام";

  actionRow.append(whatsappButton, telegramButton);
  form.querySelector(".contact-submit-row")?.after(actionRow);

  // Normalize Arabic/Persian numerals and keep only the 9 Saudi mobile digits.
  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
      const persianDigits = "۰۱۲۳۴۵۶۷۸۹";
      let value = phoneInput.value;
      value = value.replace(/[٠-٩]/g, d => String(arabicDigits.indexOf(d)));
      value = value.replace(/[۰-۹]/g, d => String(persianDigits.indexOf(d)));
      phoneInput.value = value.replace(/\D/g, "").slice(0, 9);
      phoneInput.setCustomValidity(
        /^5\d{8}$/.test(phoneInput.value)
          ? ""
          : "أدخل رقم جوال سعودي صحيحًا من 9 أرقام يبدأ بالرقم 5."
      );
      savedPayload = null;
      actionRow.hidden = false;
    });
  }

  // Any later edit means the next channel action must save the updated details.
  form.addEventListener("input", event => {
    if (event.target !== phoneInput) savedPayload = null;
  });
  form.addEventListener("change", () => {
    savedPayload = null;
  });

  // The old top-of-section shortcuts bypassed the form. Send visitors to it instead.
  directLinks.forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      const firstField = form.elements.namedItem("fullName");
      window.setTimeout(() => firstField?.focus(), 350);
      status.textContent = "أكمل بياناتك أولًا حتى نسجل طلبك ونوجهك لقناة التواصل.";
    });
  });

  function validateAndCollect() {
    const phone = String(phoneInput?.value || "").trim();

    if (!/^5\d{8}$/.test(phone)) {
      phoneInput?.setCustomValidity(
        "أدخل رقم جوال سعودي صحيحًا من 9 أرقام يبدأ بالرقم 5."
      );
      form.reportValidity();
      return null;
    }

    phoneInput.setCustomValidity("");
    if (!form.reportValidity()) return null;

    const data = new FormData(form);
    return {
      fullName: String(data.get("fullName") || "").trim(),
      phone: `+966${phone}`,
      telegramUsername: String(data.get("telegramUsername") || "").trim(),
      service: String(data.get("service") || "").trim(),
      market: String(data.get("market") || "").trim(),
      notes: ""
    };
  }

  function buildWhatsAppUrl(payload) {
    const message = [
      "طلب جديد من موقع سهم المهند",
      "------------------------------",
      `الاسم: ${payload.fullName}`,
      `رقم الجوال: ${payload.phone}`,
      `يوزر تيليجرام: ${payload.telegramUsername || "غير متوفر"}`,
      `الخدمة المطلوبة: ${payload.service}`,
      `السوق محل الاهتمام: ${payload.market}`
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function buildTelegramUrl(payload) {
    // Telegram opens the official company chat. The form data is also stored in Sheets.
    return TELEGRAM_URL;
  }

  async function saveToSheet(payload, contactMethod) {
    const body = new URLSearchParams({
      fullName: payload.fullName,
      phone: payload.phone,
      telegramUsername: payload.telegramUsername,
      service: payload.service,
      market: payload.market,
      contactMethod,
      notes: ""
    });

    // no-cors is used because this is a static website calling Google Apps Script.
    // The browser cannot read the response body in no-cors mode.
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      body
    });
  }

  async function openChosenChannel(channel) {
    if (isSaving) return;

    const payload = savedPayload || validateAndCollect();
    if (!payload) return;

    // Open a blank tab synchronously from the click to avoid popup blocking.
    const popup = window.open("about:blank", "_blank");
    if (!popup) {
      status.textContent = "اسمح بالنوافذ المنبثقة في المتصفح ثم حاول مرة أخرى.";
      return;
    }

    isSaving = true;
    whatsappButton.disabled = true;
    telegramButton.disabled = true;
    if (submitButton) submitButton.disabled = true;
    status.textContent = "جارٍ تسجيل بياناتك وتجهيز قناة التواصل...";

    try {
      if (!savedPayload) {
        await saveToSheet(payload, channel);
        savedPayload = payload;
      }

      popup.location.href =
        channel === "WhatsApp"
          ? buildWhatsAppUrl(payload)
          : buildTelegramUrl(payload);

      status.textContent =
        "تم إرسال طلب التسجيل إلى النظام. أكمل التواصل من التطبيق الذي فتحناه.";
    } catch (error) {
      popup.close();
      status.textContent =
        "تعذر إرسال الطلب حاليًا. تحقق من اتصال الإنترنت وحاول مرة أخرى.";
      console.error("Google Sheets registration error:", error);
    } finally {
      isSaving = false;
      whatsappButton.disabled = false;
      telegramButton.disabled = false;
      if (submitButton) submitButton.disabled = false;
    }
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (isSaving) return;

    const payload = validateAndCollect();
    if (!payload) return;

    isSaving = true;
    if (submitButton) submitButton.disabled = true;
    whatsappButton.disabled = true;
    telegramButton.disabled = true;
    status.textContent = "جارٍ تسجيل بياناتك في النظام...";

    try {
      await saveToSheet(payload, "بانتظار اختيار قناة التواصل");
      savedPayload = payload;
      actionRow.hidden = false;
      status.textContent =
        "تم إرسال بيانات التسجيل إلى النظام. اختر واتساب أو تيليجرام لإكمال التواصل.";
    } catch (error) {
      status.textContent =
        "تعذر إرسال الطلب حاليًا. تحقق من اتصال الإنترنت وحاول مرة أخرى.";
      console.error("Google Sheets registration error:", error);
    } finally {
      isSaving = false;
      if (submitButton) submitButton.disabled = false;
      whatsappButton.disabled = false;
      telegramButton.disabled = false;
    }
  });

  whatsappButton.addEventListener("click", () => openChosenChannel("WhatsApp"));
  telegramButton.addEventListener("click", () => openChosenChannel("Telegram"));
});
