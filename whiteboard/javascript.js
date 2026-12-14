const canvas = document.getElementById("whiteboard");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const brushValue = document.getElementById("brushValue");
const backgroundColor = document.getElementById("backgroundColor");

const drawBtn = document.getElementById("drawBtn");
const eraserBtn = document.getElementById("eraserBtn");
const undoBtn = document.getElementById("undoBtn");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const pdfBtn = document.getElementById("pdfBtn");
const emailBtn = document.getElementById("emailBtn");

const emailModal = document.getElementById("emailModal");
const emailInput = document.getElementById("emailInput");
const sendEmailBtn = document.getElementById("sendEmailBtn");
const cancelEmailBtn = document.getElementById("cancelEmailBtn");

let drawing = false;
let erasing = false;
let lastX = 0;
let lastY = 0;

let history = [];
let background = "#ffffff";

function saveState() {
    history.push(canvas.toDataURL());

    if (history.length > 30) {
        history.shift();
    }
}

function restoreCanvas(data) {
    const img = new Image();

    img.onload = function () {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    img.src = data;
}

function setCanvasSize() {
    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
        
    const oldImage = canvas.toDataURL();

    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, rect.width, rect.height);

    const img = new Image();

    img.onload = function () {
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
    };

    img.src = oldImage;
}

function fillBackground() {
    const rect = canvas.getBoundingClientRect();

    ctx.save();
    ctx.setTransform(
        window.devicePixelRatio || 1,
        0,
        0,
        window.devicePixelRatio || 1,
        0,
        0
    );

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.restore();
}

function getPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };
}

function startDrawing(event) {
    drawing = true;

    const position = getPosition(event);

    lastX = position.x;
    lastY = position.y;

    canvas.setPointerCapture(event.pointerId);
}

function draw(event) {
    if (!drawing) return;

    const position = getPosition(event);

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(position.x, position.y);

    ctx.lineWidth = brushSize.value;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.strokeStyle = erasing ? background : colorPicker.value;

    ctx.stroke();

    lastX = position.x;
    lastY = position.y;
}

function stopDrawing() {
    if (!drawing) return;

    drawing = false;
    saveState();
}

canvas.addEventListener("pointerdown", startDrawing);
canvas.addEventListener("pointermove", draw);
canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
canvas.addEventListener("pointerleave", stopDrawing);

drawBtn.addEventListener("click", function () {
    erasing = false;

    drawBtn.classList.add("active");
    eraserBtn.classList.remove("active");
});

eraserBtn.addEventListener("click", function () {
    erasing = true;

    eraserBtn.classList.add("active");
    drawBtn.classList.remove("active");
});

brushSize.addEventListener("input", function () {
    brushValue.textContent = brushSize.value + " px";
});

backgroundColor.addEventListener("input", function () {
    background = backgroundColor.value;

    fillBackground();
    saveState();
});

undoBtn.addEventListener("click", function () {
    if (history.length <= 1) {
        alert("Nema poteza za poništavanje.");
        return;
    }

    history.pop();

    restoreCanvas(history[history.length - 1]);
});

clearBtn.addEventListener("click", function () {
    const confirmed = confirm("Želiš li obrisati cijelu ploču?");

    if (!confirmed) return;

    fillBackground();
    saveState();
});

saveBtn.addEventListener("click", function () {
    const link = document.createElement("a");

    link.download = "moj-crtez.png";
    link.href = canvas.toDataURL("image/png");

    link.click();
});

pdfBtn.addEventListener("click", function () {
    if (!window.jspdf) {
        alert("PDF biblioteka nije učitana. Provjeri internet vezu.");
        return;
    }

    const { jsPDF } = window.jspdf;

    const image = canvas.toDataURL("image/png");

    const pdf = new jsPDF("landscape", "mm", "a4");

    const width = 277;
    const height = 190;

    pdf.addImage(image, "PNG", 10, 10, width, height);
    pdf.save("moj-crtez.pdf");
});

emailBtn.addEventListener("click", function () {
    emailModal.style.display = "flex";
});

cancelEmailBtn.addEventListener("click", function () {
    emailModal.style.display = "none";
    emailInput.value = "";
});

sendEmailBtn.addEventListener("click", function () {
    const email = emailInput.value.trim();

    if (!emailInput.checkValidity() || email === "") {
        alert("Unesi ispravnu e-mail adresu.");
        return;
    }

    const subject = encodeURIComponent("Moj Whiteboard crtež");
    const body = encodeURIComponent(
        "Zdravo!\n\nŽelim podijeliti svoj crtež napravljen u IPI Akademija Whiteboard aplikaciji.\n\nPrije slanja e-maila sačuvaj crtež kao PNG i dodaj ga kao prilog."
    );

    window.location.href =
        "mailto:" + email + "?subject=" + subject + "&body=" + body;

    emailModal.style.display = "none";
});

window.addEventListener("resize", setCanvasSize);

setCanvasSize();
fillBackground();
saveState();