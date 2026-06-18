const About = require('../models/About');
const { uploadToCloudinaryOrLocal, deleteFromStorage } = require('../middleware/upload');

// @desc    Get About settings
// @route   GET /api/about
// @access  Public
exports.getAbout = async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = await About.create({});
    }
    res.status(200).json({ success: true, data: about });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update About settings
// @route   PUT /api/about
// @access  Private
exports.updateAbout = async (req, res) => {
  try {
    let about = await About.findOne();
    if (!about) {
      about = await About.create({});
    }

    const { title, description } = req.body;

    if (req.file) {
      const uploadResult = await uploadToCloudinaryOrLocal(req.file, req);

      if (about.imagePublicId) {
        await deleteFromStorage(about.imagePublicId);
      }

      about.imageUrl = uploadResult.url;
      about.imagePublicId = uploadResult.publicId;
    }

    if (title !== undefined) about.title = title;
    if (description !== undefined) about.description = description;

    await about.save();

    res.status(200).json({ success: true, data: about });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
