const nameBlock = document.getElementById("nameBlock");
const body = document.body;
const batchInput = document.getElementById("batchInput");

// Mouseover / mouseout for Name
nameBlock.addEventListener("mouseover", () => {
    body.style.backgroundColor = "#ffeaa7";
    nameBlock.style.backgroundColor = "#ffeaa7";
});

nameBlock.addEventListener("mouseout", () => {
    body.style.backgroundColor = "#f4f4f9";
    nameBlock.style.backgroundColor = "#fff";
});

// Focus / blur for Batch input
batchInput.addEventListener("focus", () => {
    body.style.backgroundColor = "#fab1a0";
});

batchInput.addEventListener("blur", () => {
    body.style.backgroundColor = "#f4f4f9";
});
