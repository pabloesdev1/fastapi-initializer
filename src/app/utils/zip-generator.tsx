import JSZip from 'jszip';


export const addToZip = (zip: any, node: any, basePath = '') => {
  if (typeof node.content === 'string') {
    // Es un archivo
    const filePath = basePath ? `${basePath}/${node.name.split('/').pop()}` : node.name;
    zip.file(filePath, node.content);
  } else if (typeof node.content === 'object' && node.content !== null && node.content !== '') {
    // Es una carpeta
    const folderName = node.name.split('/').pop();
    const currentPath = basePath ? `${basePath}/${folderName}` : folderName;
    
    // Crear la carpeta
    const folder = zip.folder(currentPath);
    
    // Procesar el contenido de la carpeta
    Object.keys(node.content).forEach(key => {
      const childNode = node.content[key];
      if (typeof childNode.content === 'string') {
        // Es un archivo dentro de la carpeta
        folder.file(childNode.name.split('/').pop(), childNode.content);
      } else if (typeof childNode.content === 'object' && childNode.content !== null && childNode.content !== '') {
        // Es una subcarpeta - recursión
        addToZip(zip, childNode, currentPath);
      }
    });
  }
};



export const generateProjectZip = async (projectTree: any, fileName = 'fastapi-project.zip') => {
  try {
    const zip = new JSZip();
    
    // Procesar cada elemento del árbol del proyecto
    Object.keys(projectTree).forEach(key => {
      const node = projectTree[key];
      addToZip(zip, node);
    });

    // Generar el archivo ZIP
    const content = await zip.generateAsync({ 
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: {
        level: 6
      }
    });
    
    // Crear enlace de descarga
    const url = URL.createObjectURL(content);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Error generating ZIP:', error);
    throw error;
  }
};