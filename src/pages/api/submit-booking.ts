import type { APIRoute } from 'astro';
import type { SelectedTreatment } from '../../types/treatment';

interface BookingRequest {
  formData: {
    anreiseDatum: string;
    abreiseDatum: string;
    terminwunsch: string;
    anrede: string;
    vorname: string;
    nachname: string;
    email: string;
    telefon: string;
    zimmerreservierung: string;
    gdprConsent: boolean;
  };
  selection: SelectedTreatment[];
  totals: {
    totalItems: number;
    totalPrice: number;
    totalDuration: number;
  };
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const { formData, selection, totals } = await request.json() as BookingRequest;

    // Build email content
    const emailBody = buildEmailBody(formData, selection, totals);

    // In production, integrate with email service (SendGrid, Resend, etc.)
    // For now, we'll just log and return success
    console.log('Booking request received:');
    console.log(emailBody);

    // TODO: Send actual email
    // const emailResponse = await sendEmail({
    //   to: 'spa@tannerhof.com',
    //   subject: `Neue Behandlungsanfrage von ${formData.vorname} ${formData.nachname}`,
    //   html: emailBody
    // });

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Error processing booking:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};

function buildEmailBody(formData: any, selection: any[], totals: any): string {
  const formatPrice = (price: number) => `${price}\u00A0€`;
  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}\u00A0Min.`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins === 0 ? `${hours}h` : `${hours}h\u00A0${mins}min`;
  };

  let html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #000; color: #fcf8f2; padding: 20px; text-align: center; }
    .section { margin: 20px 0; }
    .section-title { font-weight: bold; font-size: 18px; margin-bottom: 10px; border-bottom: 2px solid #000; padding-bottom: 5px; }
    table { width: 100%; border-collapse: collapse; margin: 10px 0; }
    td { padding: 8px 0; border-bottom: 1px solid #eee; }
    .treatment-list { background: #f9f9f9; padding: 15px; margin: 10px 0; }
    .treatment-item { margin: 5px 0; }
    .total { font-weight: bold; font-size: 18px; background: #000; color: #fcf8f2; padding: 15px; margin-top: 20px; }
    .label { font-weight: bold; width: 200px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Neue Behandlungsanfrage</h1>
    </div>

    <div class="section">
      <div class="section-title">Gewünschte Behandlungen</div>
      <div class="treatment-list">
`;

  selection.forEach(item => {
    const lineTotal = item.preis * item.quantity;
    html += `        <div class="treatment-item">
          ${item.quantity}× ${item.name} – ${formatPrice(lineTotal)}
        </div>
`;
  });

  html += `      </div>
      <div class="total">
        Gesamtanzahl: ${totals.totalItems} ${totals.totalItems === 1 ? 'Behandlung' : 'Behandlungen'}<br>
        Gesamtpreis: ${formatPrice(totals.totalPrice)}${totals.totalDuration > 0 ? `<br>Gesamtdauer: ${formatDuration(totals.totalDuration)}` : ''}
      </div>
    </div>

    <div class="section">
      <div class="section-title">Aufenthalt</div>
      <table>
        <tr>
          <td class="label">Anreise:</td>
          <td>${new Date(formData.anreiseDatum).toLocaleDateString('de-DE')}</td>
        </tr>
        <tr>
          <td class="label">Abreise:</td>
          <td>${new Date(formData.abreiseDatum).toLocaleDateString('de-DE')}</td>
        </tr>
`;

  if (formData.terminwunsch) {
    html += `        <tr>
          <td class="label">Terminwünsche:</td>
          <td>${formData.terminwunsch.replace(/\n/g, '<br>')}</td>
        </tr>
`;
  }

  html += `      </table>
    </div>

    <div class="section">
      <div class="section-title">Gästedaten</div>
      <table>
`;

  if (formData.anrede) {
    html += `        <tr>
          <td class="label">Anrede:</td>
          <td>${formData.anrede}</td>
        </tr>
`;
  }

  html += `        <tr>
          <td class="label">Name:</td>
          <td>${formData.vorname} ${formData.nachname}</td>
        </tr>
        <tr>
          <td class="label">E-Mail:</td>
          <td><a href="mailto:${formData.email}">${formData.email}</a></td>
        </tr>
`;

  if (formData.telefon) {
    html += `        <tr>
          <td class="label">Telefon:</td>
          <td>${formData.telefon}</td>
        </tr>
`;
  }

  html += `        <tr>
          <td class="label">Zimmerreservierung:</td>
          <td>${formData.zimmerreservierung}</td>
        </tr>
      </table>
    </div>

    <div class="section" style="font-size: 12px; color: #666; margin-top: 30px;">
      <p>Diese Anfrage wurde über das Behandlungsanfrage-Formular auf der Website eingereicht.</p>
      <p>Der Gast hat der Datenschutzerklärung zugestimmt.</p>
    </div>
  </div>
</body>
</html>
  `;

  return html;
}

