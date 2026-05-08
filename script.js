const form = document.querySelector("#eventForm");
const formMessage = document.querySelector("#formMessage");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "Заявку прийнято. Дякуємо за участь у благодійній події!";
    form.reset();
  });
}

function setMetric(name, value, unit = "") {
  const normalizedName = name.toLowerCase();
  const target = document.querySelector(`#${normalizedName}`);

  if (target) {
    target.textContent = `${value}${unit}`;
  }

  console.log(`${name}: ${value}${unit}`);
}

/*
  Перевірка Web Vitals:
  LCP — найбільший елемент контенту, що завантажився у viewport.
  FID — затримка першої взаємодії користувача зі сторінкою.
  CLS — сукупне зміщення елементів макета.

  Увага: FID з'являється лише після першої дії користувача: клік, натискання клавіші або торкання.
*/

try {
  const lcpObserver = new PerformanceObserver((entryList) => {
    const entries = entryList.getEntries();
    const lastEntry = entries[entries.length - 1];

    if (lastEntry) {
      setMetric("LCP", Math.round(lastEntry.startTime), " ms");
    }
  });

  lcpObserver.observe({ type: "largest-contentful-paint", buffered: true });
} catch (error) {
  console.warn("LCP не підтримується цим браузером.", error);
}

try {
  let clsValue = 0;

  const clsObserver = new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      if (!entry.hadRecentInput) {
        clsValue += entry.value;
      }
    }

    setMetric("CLS", clsValue.toFixed(3));
  });

  clsObserver.observe({ type: "layout-shift", buffered: true });
} catch (error) {
  console.warn("CLS не підтримується цим браузером.", error);
}

try {
  let firstInputReported = false;

  const fidObserver = new PerformanceObserver((entryList) => {
    if (firstInputReported) return;

    const firstInput = entryList.getEntries()[0];

    if (firstInput) {
      const fid = firstInput.processingStart - firstInput.startTime;
      setMetric("FID", Math.round(fid), " ms");
      firstInputReported = true;
    }
  });

  fidObserver.observe({ type: "first-input", buffered: true });
} catch (error) {
  console.warn("FID не підтримується цим браузером.", error);
}
