let cropper;
const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");
const cropBtn = document.getElementById("cropBtn");

// Upload image
fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    preview.src = reader.result;

    if (cropper) cropper.destroy();

    cropper = new Cropper(preview, {
      aspectRatio: 35 / 45, // Passport size ratio
      viewMode: 1,
      responsive: true,
    });
  };
  reader.readAsDataURL(file);
});

// Crop and download
cropBtn.addEventListener("click", () => {
  if (!cropper) return;

  const canvas = cropper.getCroppedCanvas({
    width: 413,  // 35mm at 300 DPI
    height: 531, // 45mm at 300 DPI
  });

  const link = document.createElement("a");
  link.download = "passport-photo.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});
