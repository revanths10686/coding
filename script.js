function generatePdf() {

    const name = document.getElementById("name").value;

    if (name.trim() === "") {
        alert("Please enter a name");
        return;
    }

    fetch("http://localhost:8080/api/pdf/print-name", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: name })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("PDF generation failed");
        }
        return response.blob();
    })
    .then(blob => {
        const pdfBlob = new Blob([blob], { type: "application/pdf" });
        const url = window.URL.createObjectURL(pdfBlob);
        window.open(url, "_blank");
    })
    .catch(error => {
        console.error(error);
        alert("Error generating PDF");
    });
}
