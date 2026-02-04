import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth.js';

const router = Router();

// POST /api/payments/checkout - create mock Stripe session
router.post('/checkout', authenticate, requireRole('STUDENT'), async (req: AuthRequest, res, next) => {
  try {
    const { courseId } = req.body;
    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) return res.status(404).json({ message: 'Course not found' });

    // In production: create actual Stripe checkout session
    const mockSessionId = `cs_test_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    const payment = await prisma.payment.create({
      data: { amount: course.price, userId: req.user!.id, courseId, stripeSessionId: mockSessionId, status: 'PENDING' },
    });

    res.json({
      sessionId: mockSessionId,
      // In production: url = stripeSession.url
      url: `http://localhost:3000/payment/mock-success?session_id=${mockSessionId}&payment_id=${payment.id}`,
    });
  } catch (err) { next(err); }
});

// POST /api/payments/webhook - Stripe webhook (mock)
router.post('/webhook', async (req, res, next) => {
  try {
    const { paymentId } = req.body;
    // In production: verify Stripe webhook signature
    const payment = await prisma.payment.update({
      where: { id: paymentId },
      data: { status: 'COMPLETED' },
    });
    // Auto-enroll after payment
    await prisma.enrollment.upsert({
      where: { userId_courseId: { userId: payment.userId, courseId: payment.courseId } },
      create: { userId: payment.userId, courseId: payment.courseId },
      update: { status: 'ACTIVE' },
    });
    res.json({ received: true });
  } catch (err) { next(err); }
});

export default router;
