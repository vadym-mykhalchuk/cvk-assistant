window.addReminderGoogle = function(title) {
  window.closeGlobalModal();
  const eventTitle = encodeURIComponent(`ЦВК Помічник: ${title}`);
  const eventDesc = encodeURIComponent(`Посилання на ваш маршрут: ${window.location.origin}`);
  
  // Create dates for tomorrow 12:00 to 13:00
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(12, 0, 0, 0);
  
  const end = new Date(tomorrow);
  end.setHours(13, 0, 0, 0);
  
  const formatDate = (date) => date.toISOString().replace(/-|:|\.\d\d\d/g, "");
  const dates = `${formatDate(tomorrow)}/${formatDate(end)}`;
  
  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${eventTitle}&details=${eventDesc}&dates=${dates}`;
  window.open(url, "_blank");
};

window.addReminderICal = function(title) {
  window.closeGlobalModal();
  
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(12, 0, 0, 0);
  
  const end = new Date(tomorrow);
  end.setHours(13, 0, 0, 0);
  
  const formatDate = (date) => date.toISOString().replace(/-|:|\.\d\d\d/g, "");
  
  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//CVK Assistant//EN
BEGIN:VEVENT
DTSTAMP:${formatDate(new Date())}
DTSTART:${formatDate(tomorrow)}
DTEND:${formatDate(end)}
SUMMARY:ЦВК Помічник: ${title}
DESCRIPTION:Посилання на ваш маршрут: ${window.location.origin}
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'reminder.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

window.addReminderPush = function(title) {
  window.closeGlobalModal();
  if (!("Notification" in window) || !("serviceWorker" in navigator)) {
    window.showToast("Push-сповіщення не підтримуються вашим браузером");
    return;
  }
  
  Notification.requestPermission().then(permission => {
    if (permission === "granted") {
      navigator.serviceWorker.ready.then(registration => {
        registration.active.postMessage({
          type: 'SIMULATE_PUSH',
          title: 'Нагадування від ЦВК',
          options: {
            body: `Час виконати крок: ${title}`,
            icon: '/assets/img/logo.png', // Assuming logo exists
            badge: '/assets/img/logo.png',
            vibrate: [200, 100, 200]
          },
          delayMs: 10000 // 10 seconds for demo
        });
        // Using hardcoded string since window.translations isn't exposed globally in app.js
        window.showToast("Сповіщення налаштовано! Очікуйте його (демо).");
      });
    } else {
      window.showToast("Ви відхилили дозвіл на сповіщення");
    }
  });
};
