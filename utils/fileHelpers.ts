import { ConversionFormat } from "../types";

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

export const downloadFile = (content: string, filename: string, format: ConversionFormat) => {
  let mimeType = 'text/plain';
  let extension = 'txt';
  let finalContent: BlobPart = content || ""; // Ensure content is not null

  if (format === ConversionFormat.DOCX || format === ConversionFormat.DOC) {
    // Note: In a real production app, we would use a library like 'docx' to generate binary OpenXML.
    // For this demo without heavy bundler configs, we use an HTML-based approach which Word can open.
    mimeType = 'application/msword';
    extension = format;
    finalContent = `
      <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8">
        <title>${filename}</title>
      </head>
      <body>
        ${markdownToHtml(content || "")}
      </body>
      </html>
    `;
  }

  const blob = new Blob([finalContent], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename.replace(/\.[^/.]+$/, "")}.${extension}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// Simple Markdown to HTML converter for the demo
const markdownToHtml = (markdown: string): string => {
  if (!markdown) return "";
  
  // Bold
  let html = markdown.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  // Italic
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
  // Headers
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  // Lists
  html = html.replace(/^\- (.*$)/gim, '<ul><li>$1</li></ul>');
  // Line breaks
  html = html.replace(/\n/g, '<br />');
  
  return `<div style="font-family: Arial, sans-serif; line-height: 1.6;">${html}</div>`;
};