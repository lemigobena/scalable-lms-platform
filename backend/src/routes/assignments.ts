import { Router } from 'express';
import { prisma } from '../lib/prisma.js';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth.js';

const router = Router();

// GET /api/assignments/:id/submissions (instructor)
router.get('/:id/submissions', authenticate, requireRole('INSTRUCTOR', 'ADMIN'), async (req, res, next) => {
  try {
    const submissions = await prisma.submission.findMany({
      where: { assignmentId: req.params.id },
      include: { user: { select: { id: true, name: true, email: true, avatar: true } } },
      orderBy: { submittedAt: 'desc' },
    });
    res.json(submissions);
  } catch (err) { next(err); }
});

// POST /api/assignments/:id/submit (student)
router.post('/:id/submit', authenticate, requireRole('STUDENT'), async (req: AuthRequest, res, next) => {
  try {
    const { content, fileUrl } = req.body;
    const assignment = await prisma.assignment.findUnique({ where: { id: req.params.id } });
    if (!assignment) return res.status(404).json({ message: 'Assignment not found' });

    const isLate = assignment.dueDate && new Date() > assignment.dueDate;
    const submission = await prisma.submission.upsert({
      where: { userId_assignmentId: { userId: req.user!.id, assignmentId: req.params.id } },
      create: { content, fileUrl, userId: req.user!.id, assignmentId: req.params.id, status: isLate ? 'LATE' : 'PENDING' },
      update: { content, fileUrl, status: isLate ? 'LATE' : 'PENDING', submittedAt: new Date() },
    });
    res.status(201).json(submission);
  } catch (err) { next(err); }
});

// PUT /api/assignments/submissions/:id/grade (instructor)
router.put('/submissions/:id/grade', authenticate, requireRole('INSTRUCTOR', 'ADMIN'), async (req, res, next) => {
  try {
    const { score, feedback } = req.body;
    const submission = await prisma.submission.update({
      where: { id: req.params.id },
      data: { score, feedback, status: 'GRADED', gradedAt: new Date() },
    });
    res.json(submission);
  } catch (err) { next(err); }
});

export default router;
