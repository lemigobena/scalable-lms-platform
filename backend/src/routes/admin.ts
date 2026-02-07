import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authenticate, requireRole } from '../middleware/auth.js';

const router = Router();

// GET /api/admin/stats
router.get('/stats', authenticate, requireRole('ADMIN'), async (_req, res, next) => {
  try {
    const [totalUsers, totalCourses, totalEnrollments, revenue] = await Promise.all([
      prisma.user.count(),
      prisma.course.count(),
      prisma.enrollment.count(),
      prisma.payment.aggregate({ where: { status: 'COMPLETED' }, _sum: { amount: true } }),
    ]);
    const recentSignups = await prisma.user.findMany({ orderBy: { createdAt: 'desc' }, take: 10, select: { id: true, name: true, email: true, role: true, createdAt: true } });
    res.json({ totalUsers, totalCourses, totalEnrollments, totalRevenue: revenue._sum.amount || 0, recentSignups });
  } catch (err) { next(err); }
});

// GET /api/admin/users
router.get('/users', authenticate, requireRole('ADMIN'), async (req, res, next) => {
  try {
    const { page = 1, limit = 20, role } = req.query;
    const users = await prisma.user.findMany({
      where: role ? { role: role as any } : undefined,
      select: { id: true, name: true, email: true, role: true, createdAt: true, _count: { select: { enrollments: true } } },
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit),
      orderBy: { createdAt: 'desc' },
    });
    res.json(users);
  } catch (err) { next(err); }
});

// DELETE /api/admin/users/:id
router.delete('/users/:id', authenticate, requireRole('ADMIN'), async (req, res, next) => {
  try {
    await prisma.user.delete({ where: { id: req.params.id } });
    res.json({ message: 'User deleted' });
  } catch (err) { next(err); }
});

export default router;
