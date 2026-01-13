import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/users/me
router.get('/me', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: { id: true, name: true, email: true, role: true, avatar: true, bio: true, createdAt: true,
        enrollments: { include: { course: { select: { id: true, title: true, slug: true, thumbnail: true } } } },
        coursesCreated: req.user!.role === 'INSTRUCTOR' ? { select: { id: true, title: true, slug: true, _count: { select: { enrollments: true } } } } : false,
      },
    });
    res.json(user);
  } catch (err) { next(err); }
});

// PUT /api/users/me
router.put('/me', authenticate, async (req: AuthRequest, res, next) => {
  try {
    const { name, bio, avatar } = req.body;
    const user = await prisma.user.update({
      where: { id: req.user!.id },
      data: { name, bio, avatar },
      select: { id: true, name: true, email: true, role: true, avatar: true, bio: true },
    });
    res.json(user);
  } catch (err) { next(err); }
});

// GET /api/users/:id/stats (instructor stats)
router.get('/:id/stats', authenticate, requireRole('INSTRUCTOR', 'ADMIN'), async (req, res, next) => {
  try {
    const [totalCourses, totalStudents, totalRevenue] = await Promise.all([
      prisma.course.count({ where: { instructorId: req.params.id } }),
      prisma.enrollment.count({ where: { course: { instructorId: req.params.id } } }),
      prisma.payment.aggregate({ where: { course: { instructorId: req.params.id }, status: 'COMPLETED' }, _sum: { amount: true } }),
    ]);
    res.json({ totalCourses, totalStudents, totalRevenue: totalRevenue._sum.amount || 0 });
  } catch (err) { next(err); }
});

export default router;
