import { Router } from 'express';
import Inquiry from '../models/Inquiry.js';
import { validateInquiry } from '../validation/inquiry.js';

const router = Router();

router.post('/', async (req, res) => {
  const { value, errors } = validateInquiry(req.body);
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: 'Please check the submitted fields.', errors });
  }

  try {
    const inquiry = await Inquiry.create(value);
    return res.status(201).json({
      message: 'Thanks for reaching out. Your inquiry has been received.',
      id: inquiry.id,
    });
  } catch (error) {
    console.error('Failed to save contact inquiry:', error);
    return res.status(503).json({
      message: 'Unable to save your inquiry right now. Please try again later.',
    });
  }
});

export default router;
