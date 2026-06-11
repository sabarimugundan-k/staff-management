const cloudinary = require('../config/cloudinary');

exports.uploadFile = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'File is required' });
  }

  const result = await cloudinary.uploader.upload(req.file.path, {
    folder: 'green-era',
    resource_type: 'auto',
  });

  res.status(200).json({
    success: true,
    data: {
      url: result.secure_url,
      publicId: result.public_id,
      format: result.format,
      originalName: req.file.originalname,
      size: result.bytes,
    },
    message: 'File uploaded successfully',
  });
};

exports.uploadMultiple = async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ success: false, message: 'Files are required' });
  }

  const uploadPromises = req.files.map(file =>
    cloudinary.uploader.upload(file.path, {
      folder: 'green-era',
      resource_type: 'auto',
    })
  );

  const results = await Promise.all(uploadPromises);

  const files = results.map(result => ({
    url: result.secure_url,
    publicId: result.public_id,
    format: result.format,
  }));

  res.status(200).json({
    success: true,
    data: files,
    message: `${files.length} file(s) uploaded successfully`,
  });
};

exports.deleteFile = async (req, res) => {
  const { publicId } = req.params;

  if (!publicId) {
    return res.status(400).json({ success: false, message: 'Public ID is required' });
  }

  await cloudinary.uploader.destroy(publicId);

  res.status(200).json({ success: true, message: 'File deleted successfully' });
};
