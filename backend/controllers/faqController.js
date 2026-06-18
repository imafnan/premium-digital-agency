const Faq = require('../models/Faq');

const DEFAULT_FAQS = [
  {
    question: 'What services do you offer?',
    answer: 'We offer a range of creative digital services including premium web development (Next.js/React), bespoke UI/UX designs, and cohesive visual graphic design systems.'
  },
  {
    question: 'How long does a typical website project take?',
    answer: 'Typically, a custom marketing landing page takes 2-3 weeks, while a full SaaS website or complex web application can take 6-10 weeks depending on complexity.'
  },
  {
    question: 'Do you work with startups?',
    answer: 'Yes! We love working with early-stage and high-growth startups to design their MVP, build branding guides, and establish a premium web presence that stands out.'
  }
];

const seedFaqsIfEmpty = async () => {
  const count = await Faq.countDocuments();
  if (count === 0) {
    await Faq.insertMany(DEFAULT_FAQS);
    console.log('Seeded default FAQs.');
  }
};

// @desc    Get showing FAQs (Public)
// @route   GET /api/faqs
// @access  Public
exports.getFaqs = async (req, res) => {
  try {
    await seedFaqsIfEmpty();
    const faqs = await Faq.find({ status: 'show' });
    res.status(200).json({ success: true, count: faqs.length, data: faqs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all FAQs (Admin)
// @route   GET /api/faqs/admin
// @access  Private
exports.getAllFaqs = async (req, res) => {
  try {
    await seedFaqsIfEmpty();
    const faqs = await Faq.find();
    res.status(200).json({ success: true, count: faqs.length, data: faqs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create an FAQ
// @route   POST /api/faqs
// @access  Private
exports.createFaq = async (req, res) => {
  const { question, answer, status } = req.body;

  try {
    if (!question || !answer) {
      return res.status(400).json({ success: false, message: 'Question and answer are required' });
    }

    const faq = await Faq.create({
      question,
      answer,
      status: status || 'show'
    });

    res.status(201).json({ success: true, data: faq });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update an FAQ
// @route   PUT /api/faqs/:id
// @access  Private
exports.updateFaq = async (req, res) => {
  const { id } = req.params;
  const { question, answer, status } = req.body;

  try {
    let faq = await Faq.findById(id);
    if (!faq) {
      return res.status(404).json({ success: false, message: 'FAQ not found' });
    }

    if (question !== undefined) faq.question = question;
    if (answer !== undefined) faq.answer = answer;
    if (status !== undefined) faq.status = status;

    await faq.save();

    res.status(200).json({ success: true, data: faq });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete an FAQ
// @route   DELETE /api/faqs/:id
// @access  Private
exports.deleteFaq = async (req, res) => {
  const { id } = req.params;

  try {
    const faq = await Faq.findById(id);
    if (!faq) {
      return res.status(404).json({ success: false, message: 'FAQ not found' });
    }

    await faq.deleteOne();

    res.status(200).json({ success: true, message: 'FAQ deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
