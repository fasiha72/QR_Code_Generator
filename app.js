function generateQR() {
    const text = document.getElementById("qrText").value;
    const qrImage = document.getElementById("qrImage");

    if (text.trim() === "") {
        alert("Please enter some text");
        return;
    }

    qrImage.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" +
        encodeURIComponent(text);
};