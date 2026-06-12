window.uppy = new Uppy.Uppy({ autoProceed: false })

  .use(Uppy.Dashboard, {
    inline: true,
    target: '#uppy-dashboard',
    proudlyDisplayPoweredByUppy: false,
    showProgressDetails: true,
    showLinkToFileUploadResult: true,
    metaFields: [
      { id: 'fileName', name: 'File name', placeholder: 'Leave blank to keep original name' },
      { id: 'tags', name: 'Tags', placeholder: 'e.g. wedding, outdoor, 2026' },
    ],
  })

  .use(Uppy.Webcam, { target: Uppy.Dashboard })

  // XHR posts to our server — not to IK directly
  .use(Uppy.XHRUpload, {
    endpoint: '/upload',
    fieldName: 'file',
    formData: true,
    allowedMetaFields: ['fileName', 'tags'],
    responseUrlFieldName: 'url',
    timeout: 0,
  });

window.uppy.on('complete', (result) => {
  result.successful.forEach((f) => console.log('Uploaded:', f.uploadURL));
  result.failed.forEach((f) => console.error('Failed:', f.name, f.error));
});
