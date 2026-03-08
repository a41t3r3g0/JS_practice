let name = "";
let age = 20;
let subscription = "premium";
let lastLogin = 12;

function validateAge(age) {
  const num = Number(age);
  if (isNaN(num)) return "Not a number";
  if (num <= 0) return "Less than or equal 0";
  if (num < 18) return "Вы несовершеннолетний пользователь";
  return num;
}

const validName = function (name) {
  if (typeof name !== "string") return "Not a string";
  if (name.length === 0) return "Empty data";
  return name;
};

const validateSubscription = (sub) => {
  switch (sub) {
    case "free":
      return "free";
    case "basic":
      return "basic";
    case "premium":
      return "premium";
    default:
      return "Unknown subscription";
  }
};

function getTimeOfDay(hour) {
  if (hour > 24 || hour < 0) return "Некорректное время";
  if (hour >= 5 && hour <= 11) return "Утро";
  if (hour >= 12 && hour <= 17) return "день";
  if (hour >= 18 && hour <= 21) return "вечер";
  return "ночь";
}

function getAccessLevel(sub) {
  if (typeof sub !== "string") {
    return sub === undefined
      ? "Некорректное значение"
      : "Неизвестный уровень подписки";
  }
  const lvl = sub.toLowerCase();
  if (lvl === "premium") return "Полный доступ";
  if (lvl === "basic") return "Ограниченный доступ";
  if (lvl === "free") return "Доступ к бесплатному контенту";
  return "Неизвестный уровень подписки";
}

function displayUserInfo() {
  let timeOfDay = getTimeOfDay(lastLogin);
  let accessLevel = getAccessLevel("premium");
  return `Привет, ${validName(name)}! Вам ${validateAge(age)} лет. Сейчас ${timeOfDay}. Уровень доступа: ${accessLevel}.`;
}

// Эта строка нужна, чтобы увидеть результат
console.log(displayUserInfo());
