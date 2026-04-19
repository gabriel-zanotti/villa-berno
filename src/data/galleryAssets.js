const imageModules = import.meta.glob('../assets/images/gallery/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
})

export const galleryImages = Object.entries(imageModules)
  .sort((a, b) => a[0].localeCompare(b[0]))
  .map(([path, src], index) => {
    const file = path.split('/').pop() ?? `imagem-${index + 1}`
    const baseName = file.replace(/\.[^.]+$/, '')

    return {
      src,
      alt: `Villa Bernô - ${baseName.replace(/[-_]+/g, ' ')}`,
      label: `Foto ${index + 1}`,
    }
  })
