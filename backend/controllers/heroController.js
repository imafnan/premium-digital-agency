const Hero = require('../models/Hero');
const { uploadToCloudinaryOrLocal, deleteFromStorage } = require('../middleware/upload');

// @desc    Get Hero settings
// @route   GET /api/hero
// @access  Public
exports.getHero = async (req, res) => {
  try {
    let hero = await Hero.findOne();
    if (!hero) {
      // Create default Hero content if collection is empty
      hero = await Hero.create({});
    }
    res.status(200).json({ success: true, data: hero });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update Hero settings
// @route   PUT /api/hero
// @access  Private
exports.updateHero = async (req, res) => {
  try {
    let hero = await Hero.findOne();
    if (!hero) {
      hero = await Hero.create({});
    }

    const { title, subtitle, description, buttonText, buttonLink } = req.body;
    
    // Check if new image is uploaded
    if (req.file) {
      // Upload new image
      const uploadResult = await uploadToCloudinaryOrLocal(req.file, req);
      
      // Delete old image if it exists
      if (hero.imagePublicId) {
        await deleteFromStorage(hero.imagePublicId);
      }

      hero.imageUrl = uploadResult.url;
      hero.imagePublicId = uploadResult.publicId;
    }

    if (title !== undefined) hero.title = title;
    if (subtitle !== undefined) hero.subtitle = subtitle;
    if (description !== undefined) hero.description = description;
    if (buttonText !== undefined) hero.buttonText = buttonText;
    if (buttonLink !== undefined) hero.buttonLink = buttonLink;

    await hero.save();

    res.status(200).json({ success: true, data: hero });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
