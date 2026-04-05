const down = document.querySelector("#download");
const reset = document.querySelector("#reset");
const input = document.querySelector("#file");
const upload_box = document.querySelector(".upload-box");
const FileList = document.querySelector(".FileList");
const { jsPDF } = window.jspdf;
let allFiles = [];
upload_box.addEventListener("click", () => {
  input.click();
});
input.addEventListener("change", (e) => {
  const newFile = Array.from(e.target.files);
  newFile.forEach((file) => {
    allFiles.push(file);
    const div = document.createElement("div");
    div.innerHTML = `<span class="material-symbols-outlined"> image </span>
        <p>${file.name}</p>
        <span class="material-symbols-rounded" id="close"> close </span>
      </div>`;
    div.classList.add("FileName");
    div.querySelector("#close").addEventListener("click", () => {
      allFiles = allFiles.filter((f) => f !== file);
      console.log(allFiles);
      div.remove();
    });
    FileList.appendChild(div);
  });
});
down.addEventListener("click", async (e) => {
  if (allFiles.length === 0) {
    alert("No images been selected");
  } else {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF();
    for (let i = 0; i < allFiles.length; i++) {
      const file = allFiles[i];
      const dataUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsDataURL(file);
      });
      if (i !== 0) pdf.addPage();
      const img = new Image();
      img.src = dataUrl;
      await new Promise((resolve) => {
  img.onload = resolve;
});
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = img.width;
      const imgHeight = img.height;
      const ratio = Math.min((pageWidth - 2 * 10) / imgWidth, pageHeight / imgHeight);
      const newWidth = imgWidth * ratio;
      const newHeight = imgHeight * ratio;
      const x = (pageWidth - newWidth) / 2;
      const y = (pageHeight - newHeight) / 2;
      pdf.addImage(dataUrl, "JPG", x, y, newWidth, newHeight);
    }
    pdf.save(`Pdf_Converter_${Date.now()}.pdf`);
  }
});
reset.addEventListener("click", () => {
  allFiles.length = 0;
  FileList.innerHTML = "";
  input.value = ""
});
