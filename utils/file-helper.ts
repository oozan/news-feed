type NavigatorWithMsBlob = {
  msSaveOrOpenBlob(blob: Blob, fileName: string): void;
};

export const downloadFile = (file: File) => {
  if (window.navigator && (window.navigator as unknown as NavigatorWithMsBlob).msSaveOrOpenBlob) {
    // for IE
    (window.navigator as unknown as NavigatorWithMsBlob).msSaveOrOpenBlob(file, file.name);
  } else {
    // for Non-IE (Chrome, Firefox etc.)
    const a = document.createElement('a');
    const body = document.body;
    if (body) {
      body.appendChild(a);
      a.style.display = 'none';
      const pdfUrl = URL.createObjectURL(file);
      a.href = pdfUrl;
      a.download = file.name;
      a.click();
      a.remove();
    }
  }
};

export const blobToFile = (blob: Blob, fileName: string) => {
  return new File([blob], fileName);
};
