import { http, HttpResponse } from 'msw';

// In-memory stores
let courses = [];
let lessons = [];
let classes = [];
let exercises = [];
let students = [];

let idCounter = 1;
const genId = () => String(idCounter++);

export const handlers = [
  // Courses
  http.get('/api/courses', () => HttpResponse.json(courses)),
  http.post('/api/courses', async ({ request }) => {
    const body = await request.json();
    const course = { id: genId(), ...body, units: body.units || [], classes: body.classes || [] };
    courses.push(course);
    return HttpResponse.json(course, { status: 201 });
  }),
  http.put('/api/courses/:id', async ({ params, request }) => {
    const body = await request.json();
    const idx = courses.findIndex((c) => c.id === params.id);
    if (idx === -1) return new HttpResponse(null, { status: 404 });
    courses[idx] = { ...courses[idx], ...body };
    return HttpResponse.json(courses[idx]);
  }),
  http.delete('/api/courses/:id', ({ params }) => {
    courses = courses.filter((c) => c.id !== params.id);
    return new HttpResponse(null, { status: 204 });
  }),

  // Lessons
  http.get('/api/lessons', () => HttpResponse.json(lessons)),
  http.post('/api/lessons', async ({ request }) => {
    const body = await request.json();
    const lesson = { id: genId(), isActive: true, ...body };
    lessons.push(lesson);
    return HttpResponse.json(lesson, { status: 201 });
  }),
  http.put('/api/lessons/:id', async ({ params, request }) => {
    const body = await request.json();
    const idx = lessons.findIndex((l) => l.id === params.id);
    if (idx === -1) return new HttpResponse(null, { status: 404 });
    lessons[idx] = { ...lessons[idx], ...body };
    return HttpResponse.json(lessons[idx]);
  }),
  http.delete('/api/lessons/:id', ({ params }) => {
    lessons = lessons.filter((l) => l.id !== params.id);
    return new HttpResponse(null, { status: 204 });
  }),

  // Classes
  http.get('/api/classes', () => HttpResponse.json(classes)),
  http.post('/api/classes', async ({ request }) => {
    const body = await request.json();
    const klass = { id: genId(), lessons: [], students: [], ...body };
    classes.push(klass);
    return HttpResponse.json(klass, { status: 201 });
  }),
  http.put('/api/classes/:id', async ({ params, request }) => {
    const body = await request.json();
    const idx = classes.findIndex((c) => c.id === params.id);
    if (idx === -1) return new HttpResponse(null, { status: 404 });
    classes[idx] = { ...classes[idx], ...body };
    return HttpResponse.json(classes[idx]);
  }),

  // Exercises
  http.get('/api/exercises', () => HttpResponse.json(exercises)),
  http.post('/api/exercises', async ({ request }) => {
    const body = await request.json();
    const exercise = { id: genId(), status: 'active', ...body };
    exercises.push(exercise);
    return HttpResponse.json(exercise, { status: 201 });
  }),
  http.put('/api/exercises/:id', async ({ params, request }) => {
    const body = await request.json();
    const idx = exercises.findIndex((e) => e.id === params.id);
    if (idx === -1) return new HttpResponse(null, { status: 404 });
    exercises[idx] = { ...exercises[idx], ...body };
    return HttpResponse.json(exercises[idx]);
  }),

  // Students
  http.get('/api/students', () => HttpResponse.json(students)),
  http.post('/api/students', async ({ request }) => {
    const body = await request.json();
    const student = { id: genId(), ...body };
    students.push(student);
    return HttpResponse.json(student, { status: 201 });
  }),
];
