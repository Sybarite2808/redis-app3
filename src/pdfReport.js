const PDFDocument = require('pdfkit');
const fs = require('fs');

function generateReport({ userId, email, successCount, failCount, timestamp, failedBooks }) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument();
    const buffers = [];
    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => {
      const pdfData = Buffer.concat(buffers);
      resolve(pdfData);
    });
    doc.on('error', reject);

    doc.fontSize(18).text('Bulk Book Insertion Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`User ID: ${userId}`);
    doc.text(`Email: ${email}`);
    doc.text(`Processed At: ${timestamp}`);
    doc.moveDown();
    doc.text(`Successfully Inserted: ${successCount}`);
    doc.text(`Failed Insertions: ${failCount}`);
    if (failCount > 0 && failedBooks && failedBooks.length) {
      doc.moveDown();
      doc.text('Failed Books:', { underline: true });
      failedBooks.forEach((book, idx) => {
        doc.text(`${idx + 1}. ${book.title || 'Unknown Title'} (Reason: ${book.reason || 'N/A'})`);
      });
    }
    doc.end();
  });
}

module.exports = generateReport;
