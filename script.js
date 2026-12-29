```javascript
function showMessage() {
    alert("Welcome! Keep learning web development.");
}

document.addEventListener("DOMContentLoaded", function () {
    console.log("Web Development Practice website loaded successfully.");

    const button = document.querySelector("button");

    if (button) {
        button.addEventListener("mouseenter", function () {
            button.textContent = "Let's Learn!";
        });

        button.addEventListener("mouseleave", function () {
            button.textContent = "Click Me";
        });
    }
});
```
