const Settings = require('../models/Settings');

// @desc    Get Global Settings
// @route   GET /api/settings
// @access  Public
exports.getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }
    res.status(200).json({ success: true, data: settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update Global Settings
// @route   PUT /api/settings
// @access  Private
exports.updateSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }

    const { siteName, logoText, aboutText, copyright } = req.body;

    if (siteName !== undefined) settings.siteName = siteName;
    if (logoText !== undefined) settings.logoText = logoText;
    if (aboutText !== undefined) settings.aboutText = aboutText;
    if (copyright !== undefined) settings.copyright = copyright;

    await settings.save();

    res.status(200).json({ success: true, data: settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
