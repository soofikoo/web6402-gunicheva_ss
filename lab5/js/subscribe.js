
class Subscriber {
    constructor(name, email, agreement) {
        this.name = name;
        this.email = email;
        this.agreement = agreement;
    }

    printInfo() {
        console.log("Новый подписчик:");
        console.log(`Имя: ${this.name}`);
        console.log(`Электронная почта: ${this.email}`);
        console.log(`Согласие на рассылку: ${this.agreement ? "Да" : "Нет"}`);
    }
}

const form = document.getElementById("subscribe-form");
const nameField = document.getElementById("subscriber-name");
const emailField = document.getElementById("subscriber-email");
const agreementField = document.getElementById("subscriber-agreement");
const message = document.getElementById("subscribe-message");

function validateForm() {
    if (nameField.value.trim() === "") {
        message.textContent = "Введи своё имя.";
        return false;
    }

    if (emailField.value === "") {
        message.textContent = "Введи электронную почту.";
        return false;
    }

    if (!emailField.validity.valid) {
        message.textContent = "Проверь адрес почты. Например, name@mail.ru.";
        return false;
    }

    if (!agreementField.checked) {
        message.textContent = "Для подписки нужно согласие на рассылку.";
        return false;
    }

    message.textContent = "Всё заполнено. Можно подписываться.";
    return true;
}

form.addEventListener("input", validateForm);

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const subscriber = new Subscriber(
        nameField.value.trim(),
        emailField.value.trim(),
        agreementField.checked
    );

    try {
        const response = await fetch("http://localhost:8000/subscribers", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(subscriber)
        });

        if (!response.ok) {
            throw new Error("Ошибка отправки");
        }

        const result = await response.json();
        subscriber.printInfo();
        message.textContent = result.message;
        form.reset();
    } catch (error) {
        message.textContent = "Не удалось отправить форму. Попробуй ещё раз.";
    }
});
