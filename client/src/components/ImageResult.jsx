function ImageResult({ data, onDownload, onReset }) {
  const handleDownload = () => {
    if (data && data.imageUrl) {
      // Create a temporary link to download the image
      const link = document.createElement('a');
      link.href = data.imageUrl;
      link.download = `childpaper-${Date.now()}.png`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (onDownload) {
        onDownload();
      }
    }
  };

  return (
    <div className="result">
      <div className="result-image-container">
        <img
          src={data.imageUrl}
          alt="生成的儿童识字小报"
          className="result-image"
        />
      </div>

      <div className="result-info">
        生成完成！点击下方按钮下载图片
      </div>

      <div className="result-actions">
        <button className="btn btn-primary" onClick={handleDownload}>
          下载图片
        </button>
        <button className="btn btn-secondary" onClick={onReset}>
          重新生成
        </button>
      </div>
    </div>
  );
}

export default ImageResult;
