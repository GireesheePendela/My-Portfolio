// The resume is served straight from the site: public/Gireeshee_Pendela_Resume.pdf
// To update it, replace that file with the new PDF (keep the same name) and redeploy.

export const RESUME_CONFIG = {
  fileName: 'Gireeshee_Pendela_Resume.pdf',

  get downloadUrl() {
    return `/${this.fileName}`;
  }
};

// Download the resume instead of opening it in the browser tab
export function downloadResume() {
  const link = document.createElement('a');
  link.href = RESUME_CONFIG.downloadUrl;
  link.download = RESUME_CONFIG.fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
