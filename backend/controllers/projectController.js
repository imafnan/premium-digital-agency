const Project = require('../models/Project');
const { uploadToCloudinaryOrLocal, deleteFromStorage } = require('../middleware/upload');

const DEFAULT_PROJECTS = [
  {
    title: 'Aero SaaS Landing Page',
    description: 'A futuristic landing page design with dark gradients, smooth transitions, and high-converting layouts.',
    category: 'Landing Page Design',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000'
  },
  {
    title: 'Pulse Cryptocurreny App',
    description: 'Complete UI/UX design for a decentralized finance mobile app featuring biometric login and live market charts.',
    category: 'UI/UX Design',
    imageUrl: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=1000'
  },
  {
    title: 'Vertex Brand Identity',
    description: 'Complete visual guidelines, logo system, and typography layout for a modern technology consultancy.',
    category: 'Graphic Design',
    imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1000'
  }
];

const seedProjectsIfEmpty = async () => {
  const count = await Project.countDocuments();
  if (count === 0) {
    await Project.insertMany(DEFAULT_PROJECTS);
    console.log('Seeded default projects.');
  }
};

// @desc    Get showing projects (Public)
// @route   GET /api/projects
// @access  Public
exports.getProjects = async (req, res) => {
  try {
    await seedProjectsIfEmpty();
    const projects = await Project.find({ status: 'show' });
    res.status(200).json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all projects (Admin)
// @route   GET /api/projects/admin
// @access  Private
exports.getAllProjects = async (req, res) => {
  try {
    await seedProjectsIfEmpty();
    const projects = await Project.find();
    res.status(200).json({ success: true, count: projects.length, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a project
// @route   POST /api/projects
// @access  Private
exports.createProject = async (req, res) => {
  try {
    const { title, description, category, status } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({ success: false, message: 'Title, description, and category are required' });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Project image is required' });
    }

    const uploadResult = await uploadToCloudinaryOrLocal(req.file, req);

    const project = await Project.create({
      title,
      description,
      category,
      imageUrl: uploadResult.url,
      imagePublicId: uploadResult.publicId,
      status: status || 'show'
    });

    res.status(201).json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update a project
// @route   PUT /api/projects/:id
// @access  Private
exports.updateProject = async (req, res) => {
  const { id } = req.params;
  const { title, description, category, status } = req.body;

  try {
    let project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    if (req.file) {
      const uploadResult = await uploadToCloudinaryOrLocal(req.file, req);
      
      if (project.imagePublicId) {
        await deleteFromStorage(project.imagePublicId);
      }

      project.imageUrl = uploadResult.url;
      project.imagePublicId = uploadResult.publicId;
    }

    if (title !== undefined) project.title = title;
    if (description !== undefined) project.description = description;
    if (category !== undefined) project.category = category;
    if (status !== undefined) project.status = status;

    await project.save();

    res.status(200).json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Private
exports.deleteProject = async (req, res) => {
  const { id } = req.params;

  try {
    const project = await Project.findById(id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    // Delete image from storage
    if (project.imagePublicId) {
      await deleteFromStorage(project.imagePublicId);
    }

    await project.deleteOne();

    res.status(200).json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
