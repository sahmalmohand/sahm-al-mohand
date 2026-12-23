/* SAHM AL-MOHAND - Google Sheets contact registration */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const status = document.getElementById("registrationFormStatus");
  if (!form || !status) return;

  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyodYYly9fyKlczbmW62HT6WHzs_MDRawSAd0KOrTkqIalpgIo5ygBI0TvJJ1SZ52nReQ/exec";
  const whatsappNumber = "201146759606";
  const phoneInput = form.elements.namedItem("phone");
  let submittedData = null;
  let saveAttempted = false;

  if (phoneInput) {
    phoneInput.addEventListener("input", () => {
      const ar = "٠١٢٣٤٥٦٧٨٩", fa = "۰۱۲۳۴۵۶۷۸۹";
      let value = phoneInput.value;
      value = value.replace(/[٠-٩]/g, d => String(ar.indexOf(d)));
      value = value.replace(/[۰-۹]/g, d => String(fa.indexOf(d)));
      phoneInput.value = value.replace(/\D/g, "").slice(0, 9);
      phoneInput.setCustomValidity(/^5\d{8}$/.test(phoneInput.value) ? "" : "أدخل رقم جوال سعودي صحيحًا من 9 أرقام يبدأ بالرقم 5.");
    });
  }

  function collectData(contactMethod) {
    const data = new FormData(form);
    return {
      fullName: String(data.get("fullName") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      telegramUsername: String(data.get("telegramUsername") || "").trim(),
      service: String(data.get("service") || "").trim(),
      market: String(data.get("market") || "").trim(),
      contactMethod
    };
  }

  async function saveToSheet(payload) {
    const body = new URLSearchParams(payload);
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body
    });
  }

  function openChannel(channel) {
    const phone = `+966${submittedData.phone}`;
    const message = [
      "طلب جديد من موقع سهم المهند",
      "------------------------------",
      `الاسم: ${submittedData.fullName}`,
      `رقم الجوال: ${phone}`,
      `يوزر تيليجرام: ${submittedData.telegramUsername || "غير متوفر"}`,
      `الخدمة المطلوبة: ${submittedData.service}`,
      `السوق محل الاهتمام: ${submittedData.market}`
    ].join("\n");

    if (channel === "WhatsApp") {
      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    } else {
      window.open("https://t.me/+201146759606", "_blank", "noopener,noreferrer");
    }
  }

  function showChannelButtons() {
    const old = form.querySelector(".contact-followup-actions");
    if (old) old.remove();

    const actions = document.createElement("div");
    actions.className = "contact-followup-actions";
    actions.innerHTML = `
      <button type="button" class="contact-followup-btn contact-followup-whatsapp">تسجيل وفتح واتساب</button>
      <button type="button" class="contact-followup-btn contact-followup-telegram">تسجيل وفتح تيليجرام</button>
    `;
    form.querySelector(".contact-submit-row").after(actions);
    actions.querySelector(".contact-followup-whatsapp").addEventListener("click", () => openChannel("WhatsApp"));
    actions.querySelector(".contact-followup-telegram").addEventListener("click", () => openChannel("Telegram"));
  }

  form.addEventListener("input", () => {
    if (saveAttempted) {
      submittedData = null;
      saveAttempted = false;
      const actions = form.querySelector(".contact-followup-actions");
      if (actions) actions.remove();
    }
  });
  form.addEventListener("change", () => {
    if (saveAttempted) {
      submittedData = null;
      saveAttempted = false;
      const actions = form.querySelector(".contact-followup-actions");
      if (actions) actions.remove();
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    if (!/^5\d{8}$/.test(String(phoneInput?.value || "").trim())) {
      phoneInput?.setCustomValidity("أدخل رقم جوال سعودي صحيحًا من 9 أرقام يبدأ بالرقم 5.");
      form.reportValidity();
      return;
    }
    phoneInput.setCustomValidity("");
    if (!form.reportValidity()) return;

    const submitButton = form.querySelector(".contact-submit");
    submitButton.disabled = true;
    submitButton.textContent = "جارٍ تسجيل الطلب...";
    submittedData = collectData("بانتظار اختيار قناة التواصل");

    try {
      await saveToSheet(submittedData);
      saveAttempted = true;
      status.textContent = "تم إرسال طلب التسجيل إلى النظام. يمكنك الآن اختيار قناة التواصل؛ لن يتم فتح واتساب أو تيليجرام إلا عند الضغط على أحد الزرين.";
      showChannelButtons();
    } catch (error) {
      status.textContent = "تعذر إرسال الطلب. تحقق من اتصال الإنترنت وحاول مرة أخرى.";
      submittedData = null;
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "إرسال الطلب";
    }
  });
});
