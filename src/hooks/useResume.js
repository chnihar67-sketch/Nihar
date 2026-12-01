/**
 * useResume
 *
 * Returns two functions:
 *   viewResume()     — opens resume.pdf in a new tab
 *   downloadResume() — triggers a download with the proper filename
 *
 * Both functions first do a HEAD request to confirm the file exists.
 * If the file is missing (404) they alert the user instead of opening
 * a blank / HTML error page.
 *
 * HOW TO ADD YOUR PDF
 * -------------------
 * 1. Copy your resume PDF into:   public/resume.pdf
 * 2. That's it.  Vite copies everything in public/ to the dist root,
 *    so the file is available at /resume.pdf in both dev and production.
 */

export const RESUME_PATH     = '/resume.pdf';
export const RESUME_FILENAME = 'Nihar_Chowdary_CH_Resume.pdf';

/**
 * Check the file actually exists (HEAD request, no download).
 * Returns true/false.
 */
async function resumeExists() {
  try {
    const res = await fetch(RESUME_PATH, { method: 'HEAD' });
    // Must be 200 AND the server must return a PDF, not an HTML error page
    const ct = res.headers.get('content-type') || '';
    return res.ok && (ct.includes('pdf') || ct.includes('octet-stream'));
  } catch {
    return false;
  }
}

/**
 * Open the PDF in a new browser tab so the user can read it inline.
 */
export async function viewResume() {
  const exists = await resumeExists();
  if (!exists) {
    alert(
      'Resume PDF not found.\n\n' +
      'Please place your resume at:\n' +
      '  public/resume.pdf\n\n' +
      'Then rebuild the project.'
    );
    return;
  }
  window.open(RESUME_PATH, '_blank', 'noopener,noreferrer');
}

/**
 * Programmatically trigger a file download with the correct filename.
 * Uses a hidden <a download> element so it works across all browsers.
 */
export async function downloadResume() {
  const exists = await resumeExists();
  if (!exists) {
    alert(
      'Resume PDF not found.\n\n' +
      'Please place your resume at:\n' +
      '  public/resume.pdf\n\n' +
      'Then rebuild the project.'
    );
    return;
  }

  // Fetch the blob so the browser downloads instead of navigating
  try {
    const res  = await fetch(RESUME_PATH);
    const blob = await res.blob();
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = RESUME_FILENAME;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch {
    // Fallback: plain anchor download (works when served from same origin)
    const a    = document.createElement('a');
    a.href     = RESUME_PATH;
    a.download = RESUME_FILENAME;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}
