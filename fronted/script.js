const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("previewImage");
const loading = document.getElementById("loadingOverlay");

// Hide loading initially
loading.classList.add("hidden");

fileInput.addEventListener("change", async () => {

    const file = fileInput.files[0];
    if (!file) return;

    // PREVIEW IMAGE
    const reader = new FileReader();
    reader.onload = () => {
        preview.src = reader.result;
        preview.classList.remove("hidden");

        // 🔥 SAVE IMAGE FOR RESULT PAGE
        localStorage.setItem("preview", reader.result);
    };
    reader.readAsDataURL(file);

    // SHOW LOADING
    loading.classList.remove("hidden");

    const formData = new FormData();
    formData.append("file", file);

    try {
        const res = await fetch("http://127.0.0.1:8000/predict", {
            method: "POST",
            body: formData
        });

        const data = await res.json();

        // SAVE RESULT
        localStorage.setItem("result", JSON.stringify(data));

        // REDIRECT
        window.location.href = "result.html";

    } catch (err) {
        alert("Backend error ❌");
        loading.classList.add("hidden");
    }
});