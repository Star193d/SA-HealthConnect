export const downloadHTML = (title: string, content: string) => {
  const html = `<html><head><title>${title}</title><style>body{font-family:sans-serif;padding:20px;line-height:1.6;color:#333;}table{width:100%;border-collapse:collapse;margin-top:20px;}th,td{border:1px solid #ddd;padding:8px;text-align:left;}th{background-color:#f4f4f4;}</style></head><body>
    <div style="text-align:center;margin-bottom:30px;">
      <h1 style="color:#00c9a7;margin:0;">⚕ SA HealthConnect</h1>
      <p style="color:#666;margin:0;">Official Medical Document</p>
    </div>
    <h2>${title}</h2>${content}
    <div style="margin-top:40px;padding-top:20px;border-top:1px solid #eee;font-size:12px;color:#888;display:flex;justify-content:space-between;">
      <div>
        <strong>POPIA Compliant Document - SA HealthConnect</strong><br/>
        Generated: ${new Date().toLocaleString()}<br/>
        <br/>
        <em>Digital Signature: _______________________</em>
      </div>
      <div style="width:80px;height:80px;border:1px solid #ccc;display:flex;align-items:center;justify-content:center;font-size:10px;">[QR CODE]</div>
    </div>
  </body></html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${title.replace(/\s+/g, '_')}.html`;
  a.click();
  URL.revokeObjectURL(url);
};

export const downloadInvoiceHTML = (invoice: any) => {
  const subtotal = (invoice.amount * 0.91).toFixed(2);
  const tax = (invoice.amount * 0.09).toFixed(2);
  const total = invoice.amount.toFixed(2);
  
  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Invoice ${invoice.id}</title>
<style>
  body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; margin: 0; padding: 0; color: #333; background: #f0f0f0; }
  .container { display: flex; max-width: 800px; margin: 20px auto; background: #fff; min-height: 1000px; position: relative; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
  .sidebar { width: 40px; background-color: #00c9a7; flex-shrink: 0; }
  .content { flex-grow: 1; padding: 50px 60px; }
  h1 { font-size: 32px; font-weight: bold; letter-spacing: 1px; margin-top: 0; margin-bottom: 40px; text-transform: uppercase; }
  .info-section { display: flex; justify-content: space-between; margin-bottom: 30px; }
  .info-block { width: 45%; }
  .info-title { color: #00c9a7; font-weight: bold; margin-bottom: 10px; font-size: 14px; }
  .info-text { font-size: 14px; line-height: 1.5; color: #555; }
  .summary-box { display: flex; justify-content: space-between; border: 1px solid #ccc; padding: 15px 20px; margin-bottom: 30px; }
  .summary-item { text-align: left; }
  .summary-label { color: #00c9a7; font-weight: bold; font-size: 12px; text-transform: uppercase; margin-bottom: 5px; }
  .summary-value { font-size: 18px; font-weight: bold; color: #000; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 40px; }
  th { background-color: #00c9a7; color: white; text-align: left; padding: 10px 15px; font-size: 14px; border: 1px solid #00a88a; }
  td { padding: 10px 15px; border: 1px solid #ccc; font-size: 14px; color: #555; height: 20px; }
  tr:nth-child(even) td { background-color: #f9f9f9; }
  .bottom-section { display: flex; justify-content: space-between; align-items: flex-start; }
  .notes-box { border: 1px solid #ccc; padding: 15px; width: 50%; }
  .notes-title { font-weight: bold; font-size: 12px; margin-bottom: 5px; color: #000; }
  .notes-text { font-size: 12px; color: #555; }
  .totals { width: 40%; text-align: right; }
  .totals-row { display: flex; justify-content: flex-end; margin-bottom: 8px; font-size: 14px; color: #000; }
  .totals-label { font-weight: bold; margin-right: 15px; width: 100px; }
  .totals-value { font-weight: bold; width: 80px; text-align: left; }
  .totals-row.grand-total { font-size: 20px; margin-top: 15px; padding-top: 15px; border-top: 2px solid #ccc; }
  .footer { margin-top: 60px; display: flex; justify-content: space-between; align-items: flex-end; font-size: 12px; color: #555; }
  .footer-contact { line-height: 1.5; }
  .footer-contact a { color: #00c9a7; text-decoration: none; font-weight: bold; }
  .footer-logo { text-align: right; }
  .footer-logo-title { font-weight: bold; font-size: 16px; margin-bottom: 2px; display: flex; align-items: center; justify-content: flex-end; gap: 8px; color: #000; }
  .footer-logo-subtitle { font-size: 12px; }
  .popia-footer { margin-top: 30px; padding-top: 15px; border-top: 1px solid #eee; font-size: 10px; color: #999; text-align: center; display:flex; justify-content:space-between; align-items:flex-end; }
</style>
</head>
<body>
  <div class="container">
    <div class="sidebar"></div>
    <div class="content">
      <h1>MEDICAL INVOICE</h1>
      <div class="info-section">
        <div class="info-block">
          <div class="info-title">Patient Information</div>
          <div class="info-text">
            ${invoice.patient}<br>
            (555) 595-5999<br>
            11 Rosewood Drive,<br>
            Collingwood, NY 33580
          </div>
        </div>
        <div class="info-block">
          <div class="info-title">Prescribing Physician's Information</div>
          <div class="info-text">
            Dr. Anna Bride<br>
            (555) 505-5000<br>
            102 Trope Street,<br>
            New York, NY 45568
          </div>
        </div>
      </div>
      <div class="summary-box">
        <div class="summary-item">
          <div class="summary-label">INVOICE NUMBER</div>
          <div class="summary-value">${invoice.id.replace('INV-', '')}</div>
        </div>
        <div class="summary-item">
          <div class="summary-label">DATE</div>
          <div class="summary-value">${invoice.date}</div>
        </div>
        <div class="summary-item">
          <div class="summary-label">INVOICE DUE DATE</div>
          <div class="summary-value">07/30/23</div>
        </div>
        <div class="summary-item">
          <div class="summary-label">Amount DUE</div>
          <div class="summary-value">R${total}</div>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th style="width: 35%;">ITEM</th>
            <th style="width: 45%;">DESCRIPTION</th>
            <th style="width: 20%;">PRICE</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Consultation</td>
            <td>General check up (ICD-10: ${invoice.icd10})</td>
            <td>R${subtotal}</td>
          </tr>
          <tr><td>&nbsp;</td><td></td><td></td></tr>
          <tr><td>&nbsp;</td><td></td><td></td></tr>
          <tr><td>&nbsp;</td><td></td><td></td></tr>
          <tr><td>&nbsp;</td><td></td><td></td></tr>
        </tbody>
      </table>
      <div class="bottom-section">
        <div class="notes-box">
          <div class="notes-title">NOTES</div>
          <div class="notes-text">A prescription has been written out for patient, for an acute throat infection.</div>
        </div>
        <div class="totals">
          <div class="totals-row">
            <div class="totals-label">SUB TOTAL</div>
            <div class="totals-value">R${subtotal}</div>
          </div>
          <div class="totals-row">
            <div class="totals-label">TAX RATE</div>
            <div class="totals-value">9%</div>
          </div>
          <div class="totals-row">
            <div class="totals-label">TAX</div>
            <div class="totals-value">R${tax}</div>
          </div>
          <div class="totals-row grand-total">
            <div class="totals-label">TOTAL</div>
            <div class="totals-value">R${total}</div>
          </div>
        </div>
      </div>
      <div class="footer">
        <div class="footer-contact">
          For more information or any issues or concerns,<br>
          email us at <a href="mailto:invoices@sahealthconnect.com">invoices@sahealthconnect.com</a>
        </div>
        <div class="footer-logo">
          <div class="footer-logo-title">
            <span style="color: #00c9a7; font-size: 20px;">⚕</span> SA HEALTHCONNECT
          </div>
          <div class="footer-logo-subtitle">www.sahealthconnect.com</div>
        </div>
      </div>
      <div class="popia-footer">
        <div style="text-align:left;">
          POPIA Compliant Document - SA HealthConnect | Generated: ${new Date().toLocaleString()}<br/><br/>
          <em>Digital Signature: _______________________</em>
        </div>
        <div style="width:60px;height:60px;border:1px solid #ccc;display:flex;align-items:center;justify-content:center;font-size:8px;">[QR CODE]</div>
      </div>
    </div>
  </div>
</body>
</html>`;
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Invoice_${invoice.id}.html`;
  a.click();
  URL.revokeObjectURL(url);
};
