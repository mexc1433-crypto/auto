Telegram.WebApp.ready();
Telegram.WebApp.expand();

const user = Telegram.WebApp.initDataUnsafe.user;
document.getElementById("username").innerText = user?.username || "مستخدم مجهول";

const userData = {
  balance: parseFloat(localStorage.getItem("cmd_balance") || "0"),
  xp: parseInt(localStorage.getItem("cmd_xp") || "0"),
  adsWatchedToday: parseInt(localStorage.getItem("adsWatchedToday") || "0")
};

const dailyLimit = 200;
const xpPerAd = 10;

function updateDisplay() {
  document.getElementById("score").innerText = `النقاط: ${userData.balance.toFixed(2)} CMD | ${userData.xp} XP`;
}

function showMessage(msg) {
  document.getElementById("status").innerText = msg;
}

async function watchAd() {
  if (userData.adsWatchedToday >= dailyLimit) {
    showMessage(`وصلت للحد الأقصى اليوم (${dailyLimit} إعلان)`);
    return;
  }
  
  showMessage("جاري تشغيل الإعلان...");
  
  try {
    await show_9800891();
    userData.adsWatchedToday += 1;
    userData.balance += 0.10;
    userData.xp += xpPerAd;
    
    localStorage.setItem("cmd_balance", userData.balance.toFixed(2));
    localStorage.setItem("cmd_xp", userData.xp.toString());
    localStorage.setItem("adsWatchedToday", userData.adsWatchedToday.toString());
    
    updateDisplay();
    showMessage(`✅ حصلت على 0.10 CMD و ${xpPerAd} XP`);
  } catch (err) {
    console.error(err);
    showMessage("حدث خطأ أثناء عرض الإعلان");
  }
}

setInterval(watchAd, 20000);
updateDisplay();