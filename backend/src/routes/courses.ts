import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/courses - list all published courses
router.get('/', async (_req, res, next) => {
  try {
    const courses = await prisma.course.findMany({
      where: { isPublished: true },
      include: { instructor: { select: { id: true, name: true, avatar: true } }, _count: { select: { enrollments: true, modules: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json(courses);
  } catch (err) { next(err); }
});

// GET /api/courses/:slug - get single course
router.get('/:slug', async (req, res, next) => {
  try {
    const course = await prisma.course.findUnique({
      where: { slug: req.params.slug },
      include: {
        instructor: { select: { id: true, name: true, avatar: true, bio: true } },
        modules: { include: { lessons: { orderBy: { order: 'asc' } } }, orderBy: { order: 'asc' } },
        _count: { select: { enrollments: true } },
      },
    });
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (err) { next(err); }
});

// POST /api/courses - create course (instructor only)
router.post('/', authenticate, requireRole('INSTRUCTOR', 'ADMIN'), async (req: AuthRequest, res, next) => {
  try {
    const { title, description, price, isPremium } = req.body;
    const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now();
    const course = await prisma.course.create({
      data: { title, slug, description, price: price || 0, isPremium: isPremium || false, instructorId: req.user!.id },
    });
    res.status(201).json(course);
  } catch (err) { next(err); }
});

// PUT /api/courses/:id - update course
router.put('/:id', authenticate, requireRole('INSTRUCTOR', 'ADMIN'), async (req: AuthRequest, res, next) => {
  try {
    const course = await prisma.course.findUnique({ where: { id: req.params.id } });
    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (course.instructorId !== req.user!.id && req.user!.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const updated = await prisma.course.update({ where: { id: req.params.id }, data: req.body });
    res.json(updated);
  } catch (err) { next(err); }
});

// POST /api/courses/:id/enroll - enroll student
router.post('/:id/enroll', authenticate, requireRole('STUDENT'), async (req: AuthRequest, res, next) => {
  try {
    const course = await prisma.course.findUnique({ where: { id: req.params.id } });
    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (course.isPremium) return res.status(402).json({ message: 'Payment required' });

    const enrollment = await prisma.enrollment.upsert({
      where: { userId_courseId: { userId: req.user!.id, courseId: req.params.id } },
      create: { userId: req.user!.id, courseId: req.params.id },
      update: { status: 'ACTIVE' },
    });
    res.status(201).json(enrollment);
  } catch (err) { next(err); }
});

// GET /api/courses/:id/modules - get modules for a course
router.get('/:id/modules', authenticate, async (req, res, next) => {
  try {
    const modules = await prisma.module.findMany({
      where: { courseId: req.params.id },
      include: { lessons: { orderBy: { order: 'asc' } } },
      orderBy: { order: 'asc' },
    });
    res.json(modules);
  } catch (err) { next(err); }
});

export default router;
