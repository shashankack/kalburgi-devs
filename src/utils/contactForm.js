/**
 * Submit contact form data to a Google Apps Script web app,
 * which appends a row to the linked Google Sheet.
 *
 * Uses Content-Type text/plain (via JSON body without a custom
 * application/json header) so browsers skip the CORS preflight.
 */
export async function submitContactLead(payload) {
  const endpoint = import.meta.env.VITE_GOOGLE_SHEETS_SCRIPT_URL?.trim();

  if (!endpoint) {
    throw new Error(
      "Missing VITE_GOOGLE_SHEETS_SCRIPT_URL. Add it to your .env file.",
    );
  }

  const response = await fetch(endpoint, {
    method: "POST",
    // Do NOT set Content-Type to application/json  that triggers
    // an OPTIONS preflight that Apps Script cannot answer.
    body: JSON.stringify({
      ...payload,
      submittedAt: new Date().toISOString(),
      source: "kalburgi-website",
    }),
  });

  if (!response.ok) {
    throw new Error(`Sheet request failed (${response.status})`);
  }

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error("Unexpected response from Google Sheets endpoint");
  }

  if (!result?.ok) {
    throw new Error(result?.error || "Could not save your enquiry");
  }

  return result;
}
