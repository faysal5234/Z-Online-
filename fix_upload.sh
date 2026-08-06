cat << 'INNER_EOF' > replacement.txt
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setDocFileName(file.name);
      
      if (!file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => setDocFileUrl(reader.result as string);
        reader.readAsDataURL(file);
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const max_size = 800;
          
          if (width > height) {
            if (width > max_size) {
              height *= max_size / width;
              width = max_size;
            }
          } else {
            if (height > max_size) {
              width *= max_size / height;
              height = max_size;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.6);
            setDocFileUrl(dataUrl);
          }
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  };
INNER_EOF

# Now replace the function in AddUserModal.tsx
sed -i '/const handleFileUpload =/,/};/c\$(cat replacement.txt)' src/components/modals/AddUserModal.tsx
