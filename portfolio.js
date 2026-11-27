const preview = document.querySelector('.project-preview');
const previewTitle = preview.querySelector('h2');
const previewDescription = preview.querySelector('.preview-description');
const previewArt = preview.querySelector('.preview-art');

for (const button of document.querySelectorAll('.view-project')) {
  button.addEventListener('click', () => {
    const project = button.closest('.project');
    const art = project.querySelector('.project-art');

    previewTitle.textContent = project.querySelector('h2').textContent;
    previewDescription.textContent = project.querySelector('.project-copy p').textContent;
    previewArt.src = art.currentSrc || art.src;
    previewArt.alt = art.alt;
    preview.showModal();
  });
}
