const TeamMember = require('../models/TeamMember');
const { uploadToCloudinaryOrLocal, deleteFromStorage } = require('../middleware/upload');

const DEFAULT_TEAM = [
  {
    name: 'Sarah Jenkins',
    position: 'CEO & Creative Director',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000'
  },
  {
    name: 'Marcus Chen',
    position: 'Lead UX Architect',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000'
  },
  {
    name: 'Elena Rostova',
    position: 'Principal Engineer',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000'
  }
];

const seedTeamIfEmpty = async () => {
  const count = await TeamMember.countDocuments();
  if (count === 0) {
    await TeamMember.insertMany(DEFAULT_TEAM);
    console.log('Seeded default team members.');
  }
};

// @desc    Get showing team members (Public)
// @route   GET /api/team
// @access  Public
exports.getTeam = async (req, res) => {
  try {
    await seedTeamIfEmpty();
    const team = await TeamMember.find({ status: 'show' });
    res.status(200).json({ success: true, count: team.length, data: team });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all team members (Admin)
// @route   GET /api/team/admin
// @access  Private
exports.getAllTeamMembers = async (req, res) => {
  try {
    await seedTeamIfEmpty();
    const team = await TeamMember.find();
    res.status(200).json({ success: true, count: team.length, data: team });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a team member
// @route   POST /api/team
// @access  Private
exports.createTeamMember = async (req, res) => {
  try {
    const { name, position, status } = req.body;

    if (!name || !position) {
      return res.status(400).json({ success: false, message: 'Name and position are required' });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Photo is required' });
    }

    const uploadResult = await uploadToCloudinaryOrLocal(req.file, req);

    const member = await TeamMember.create({
      name,
      position,
      imageUrl: uploadResult.url,
      imagePublicId: uploadResult.publicId,
      status: status || 'show'
    });

    res.status(201).json({ success: true, data: member });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update a team member
// @route   PUT /api/team/:id
// @access  Private
exports.updateTeamMember = async (req, res) => {
  const { id } = req.params;
  const { name, position, status } = req.body;

  try {
    let member = await TeamMember.findById(id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Team member not found' });
    }

    if (req.file) {
      const uploadResult = await uploadToCloudinaryOrLocal(req.file, req);
      
      if (member.imagePublicId) {
        await deleteFromStorage(member.imagePublicId);
      }

      member.imageUrl = uploadResult.url;
      member.imagePublicId = uploadResult.publicId;
    }

    if (name !== undefined) member.name = name;
    if (position !== undefined) member.position = position;
    if (status !== undefined) member.status = status;

    await member.save();

    res.status(200).json({ success: true, data: member });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a team member
// @route   DELETE /api/team/:id
// @access  Private
exports.deleteTeamMember = async (req, res) => {
  const { id } = req.params;

  try {
    const member = await TeamMember.findById(id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Team member not found' });
    }

    if (member.imagePublicId) {
      await deleteFromStorage(member.imagePublicId);
    }

    await member.deleteOne();

    res.status(200).json({ success: true, message: 'Team member deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
