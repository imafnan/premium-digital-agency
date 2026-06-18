const Service = require('../models/Service');

const DEFAULT_SERVICES = [
  {
    icon: 'Cpu',
    title: 'Web Development',
    description: 'Building high-performance, responsive websites and web applications tailored for speed, SEO, and user engagement.'
  },
  {
    icon: 'Layers',
    title: 'UI/UX Design',
    description: 'Crafting user-centric interfaces and smooth experiences that delight users and drive conversions.'
  },
  {
    icon: 'Palette',
    title: 'Graphic Design',
    description: 'Developing cohesive brand visual identities, marketing materials, and digital assets that capture your essence.'
  }
];

// Helper to seed services if empty
const seedServicesIfEmpty = async () => {
  const count = await Service.countDocuments();
  if (count === 0) {
    await Service.insertMany(DEFAULT_SERVICES);
    console.log('Seeded default services.');
  }
};

// @desc    Get showing services (Public)
// @route   GET /api/services
// @access  Public
exports.getServices = async (req, res) => {
  try {
    await seedServicesIfEmpty();
    const services = await Service.find({ status: 'show' });
    res.status(200).json({ success: true, count: services.length, data: services });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all services including hidden (Admin)
// @route   GET /api/services/admin
// @access  Private
exports.getAllServices = async (req, res) => {
  try {
    await seedServicesIfEmpty();
    const services = await Service.find();
    res.status(200).json({ success: true, count: services.length, data: services });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a new service
// @route   POST /api/services
// @access  Private
exports.createService = async (req, res) => {
  const { title, description, icon, status } = req.body;

  try {
    if (!title || !description || !icon) {
      return res.status(400).json({ success: false, message: 'Title, description, and icon are required' });
    }

    const service = await Service.create({
      title,
      description,
      icon,
      status: status || 'show'
    });

    res.status(201).json({ success: true, data: service });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update an existing service
// @route   PUT /api/services/:id
// @access  Private
exports.updateService = async (req, res) => {
  const { id } = req.params;
  const { title, description, icon, status } = req.body;

  try {
    let service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    if (title !== undefined) service.title = title;
    if (description !== undefined) service.description = description;
    if (icon !== undefined) service.icon = icon;
    if (status !== undefined) service.status = status;

    await service.save();

    res.status(200).json({ success: true, data: service });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a service
// @route   DELETE /api/services/:id
// @access  Private
exports.deleteService = async (req, res) => {
  const { id } = req.params;

  try {
    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    await service.deleteOne();

    res.status(200).json({ success: true, message: 'Service deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
