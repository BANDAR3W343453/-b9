const SERVER_URL = "http://127.0.0.1:5000/activate";

function activate() {
  const key = document.getElementById("key").value;
  const status = document.getElementById("status");

  if (!key) {
    status.textContent = "⚠️ أدخل كلمة المرور";
    return;
  }

  fetch(SERVER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ key: key })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      status.textContent = "✅ تم التفعيل بنجاح";
      status.style.color = "lime";
    } else {
      status.textContent = "❌ كلمة المرور غير صحيحة";
      status.style.color = "red";
    }
  })
  .catch(() => {
    status.textContent = "🚫 السيرفر غير متصل";
    status.style.color = "orange";
  });
}
