const openButtons = document.querySelectorAll(".cert-open");
const closeButtons = document.querySelectorAll(".cert-close");

openButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const dialog = button.parentElement.querySelector("dialog");
        dialog.showModal();
    });
});

closeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        button.closest("dialog").close();
    });
});