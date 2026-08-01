const dropArea = document.getElementById("drop-area");
const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");
const progressBar = document.getElementById("progress-bar");
const statusText = document.getElementById("status");
const errorText = document.getElementById("error");

window.addEventListener("load", () => {
    const savedImage = localStorage.getItem("uploadedImage");

    if (savedImage) {
        preview.src = savedImage;
        preview.style.display = "block";
    }
});

dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
});

dropArea.addEventListener("drop", (e) => {
    e.preventDefault();

    const file = e.dataTransfer.files[0];
    handleFile(file);
});

fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    handleFile(file);
});

function handleFile(file) {

    errorText.textContent = "";
    statusText.textContent = "";

    if (!file) return;

    const validTypes = [
        "image/jpeg",
        "image/png",
        "image/gif"
    ];

    if (!validTypes.includes(file.type)) {
        errorText.textContent =
            "Only JPG, PNG and GIF images are allowed!";
        return;
    }

    let progress = 0;

    const interval = setInterval(() => {
        progress += 10;
        progressBar.style.width = progress + "%";

        if (progress >= 100) {
            clearInterval(interval);
            statusText.textContent =
                "Upload Complete!";
        }
    }, 200);

    const reader = new FileReader();

    reader.onload = function (e) {
        preview.src = e.target.result;
        preview.style.display = "block";

        localStorage.setItem(
            "uploadedImage",
            e.target.result
        );
    };

    reader.readAsDataURL(file);
}