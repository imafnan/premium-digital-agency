const ContactInfo = require('../models/ContactInfo');

// @desc    Get Contact Info
// @route   GET /api/contact-info
// @access  Public
exports.getContactInfo = async (req, res) => {
  try {
    let contact = await ContactInfo.findOne();
    if (!contact) {
      contact = await ContactInfo.create({});
    }
    res.status(200).json({ success: true, data: contact });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update Contact Info
// @route   PUT /api/contact-info
// @access  Private
exports.updateContactInfo = async (req, res) => {
  try {
    let contact = await ContactInfo.findOne();
    if (!contact) {
      contact = await ContactInfo.create({});
    }

    const { email, phone, whatsapp, address, facebook, linkedin, instagram } = req.body;

    if (email !== undefined) contact.email = email;
    if (phone !== undefined) contact.phone = phone;
    if (whatsapp !== undefined) contact.whatsapp = whatsapp;
    if (address !== undefined) contact.address = address;
    if (facebook !== undefined) contact.facebook = facebook;
    if (linkedin !== undefined) contact.linkedin = linkedin;
    if (instagram !== undefined) contact.instagram = instagram;

    await contact.save();

    res.status(200).json({ success: true, data: contact });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
