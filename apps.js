window.exportarPDF = function () {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("📦 Stock de Productos", 10, 10);

    let y = 20;

    productos.forEach(p => {

        const linea = `${p.nombre} | ${p.categoria} | ${p.cantidad}`;

        doc.text(linea, 10, y);

        y += 10;

        // salto de página automático
        if (y > 280) {
            doc.addPage();
            y = 10;
        }
    });

    doc.save("stock.pdf");
};