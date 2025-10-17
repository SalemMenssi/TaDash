export function validateUser(obj) {
  const errors = [];
  if (!obj || typeof obj !== 'object') { errors.push('Value must be an object'); return { valid: false, errors }; }
  { const v = obj['firstName']; if (v !== undefined && !(typeof v === "string")) { errors.push('firstName invalid'); } }
  { const v = obj['lastName']; if (v !== undefined && !(typeof v === "string")) { errors.push('lastName invalid'); } }
  { const v = obj['email']; if (v !== undefined && !(typeof v === "string")) { errors.push('email invalid'); } }
  { const v = obj['password']; if (v !== undefined && !(typeof v === "string")) { errors.push('password invalid'); } }
  { const v = obj['phone']; if (v !== undefined && !(typeof v === "string")) { errors.push('phone invalid'); } }
  { const v = obj['age']; if (v !== undefined && !(typeof v === "number" && !Number.isNaN(v))) { errors.push('age invalid'); } }
  { const v = obj['educationGrade']; if (v !== undefined && !(typeof v === "string")) { errors.push('educationGrade invalid'); } }
  { const v = obj['role']; if (v !== undefined && !((v === 'parent' || v === 'user' || v === 'admin' || v === 'teacher'))) { errors.push('role invalid'); } }
  { const v = obj['avatar']; if (v !== undefined && !(typeof v === "string")) { errors.push('avatar invalid'); } }
  { const v = obj['coverImage']; if (v !== undefined && !(typeof v === "string")) { errors.push('coverImage invalid'); } }
  { const v = obj['level']; if (v !== undefined && !((v === 'beginner' || v === 'advanced' || v === 'master' || v === 'grandMaster'))) { errors.push('level invalid'); } }
  { const v = obj['expPoint']; if (v !== undefined && !(typeof v === "number" && !Number.isNaN(v))) { errors.push('expPoint invalid'); } }
  { const v = obj['badges']; if (v !== undefined && !(Array.isArray(v))) { errors.push('badges invalid'); } }
  { const v = obj['socialMediaLinks']; if (v !== undefined && !(v && typeof v === 'object')) { errors.push('socialMediaLinks must be object'); } }
  { const v = obj['language']; if (v !== undefined && !(typeof v === "string")) { errors.push('language invalid'); } }
  { const v = obj['achievements']; if (v !== undefined && !(Array.isArray(v))) { errors.push('achievements invalid'); } }
  { const v = obj['enrolledCourses']; if (v !== undefined && !(Array.isArray(v))) { errors.push('enrolledCourses invalid'); } }
  { const v = obj['classes']; if (v !== undefined && !(Array.isArray(v))) { errors.push('classes invalid'); } }
  { const v = obj['loginDates']; if (v !== undefined && !(Array.isArray(v))) { errors.push('loginDates invalid'); } }
  { const v = obj['lastUnreadMessages']; if (v !== undefined && !(typeof v === "number" && !Number.isNaN(v))) { errors.push('lastUnreadMessages invalid'); } }
  { const v = obj['resetCode']; if (v !== undefined && !(typeof v === "string")) { errors.push('resetCode invalid'); } }
  { const v = obj['isActive']; if (v !== undefined && !(typeof v === "boolean")) { errors.push('isActive invalid'); } }
  return { valid: errors.length === 0, errors };
}

export function validateCourse(obj) {
  const errors = [];
  if (!obj || typeof obj !== 'object') { errors.push('Value must be an object'); return { valid: false, errors }; }
  { const v = obj['title']; if (v !== undefined && !(typeof v === "string")) { errors.push('title invalid'); } }
  { const v = obj['description']; if (v !== undefined && !(typeof v === "string")) { errors.push('description invalid'); } }
  { const v = obj['instructor']; if (v !== undefined && !(typeof v === "string")) { errors.push('instructor invalid'); } }
  { const v = obj['enrolledUsers']; if (v !== undefined && !(Array.isArray(v))) { errors.push('enrolledUsers invalid'); } }
  { const v = obj['units']; if (v !== undefined && !(Array.isArray(v))) { errors.push('units invalid'); } }
  { const v = obj['classes']; if (v !== undefined && !(Array.isArray(v))) { errors.push('classes invalid'); } }
  { const v = obj['price']; if (v !== undefined && !(typeof v === "number" && !Number.isNaN(v))) { errors.push('price invalid'); } }
  { const v = obj['duration']; if (v !== undefined && !(typeof v === "number" && !Number.isNaN(v))) { errors.push('duration invalid'); } }
  { const v = obj['language']; if (v !== undefined && !(typeof v === "string")) { errors.push('language invalid'); } }
  { const v = obj['rating']; if (v !== undefined && !(v && typeof v === "object")) { errors.push('rating invalid'); } }
  { const v = obj['requirements']; if (v !== undefined && !(Array.isArray(v))) { errors.push('requirements invalid'); } }
  { const v = obj['objectives']; if (v !== undefined && !(Array.isArray(v))) { errors.push('objectives invalid'); } }
  { const v = obj['certificate']; if (v !== undefined && !(v && typeof v === "object")) { errors.push('certificate invalid'); } }
  { const v = obj['status']; if (v !== undefined && !((v === 'draft' || v === 'pending_approval' || v === 'approved' || v === 'rejected' || v === 'published'))) { errors.push('status invalid'); } }
  { const v = obj['adminFeedback']; if (v !== undefined && !(typeof v === "string")) { errors.push('adminFeedback invalid'); } }
  { const v = obj['thumbnail']; if (v !== undefined && !(typeof v === "string")) { errors.push('thumbnail invalid'); } }
  { const v = obj['category']; if (v !== undefined && !(typeof v === "string")) { errors.push('category invalid'); } }
  { const v = obj['tags']; if (v !== undefined && !(Array.isArray(v))) { errors.push('tags invalid'); } }
  { const v = obj['level']; if (v !== undefined && !((v === 'beginner' || v === 'intermediate' || v === 'advanced'))) { errors.push('level invalid'); } }
  { const v = obj['isActive']; if (v !== undefined && !(typeof v === "boolean")) { errors.push('isActive invalid'); } }
  return { valid: errors.length === 0, errors };
}

export function validateClass(obj) {
  const errors = [];
  if (!obj || typeof obj !== 'object') { errors.push('Value must be an object'); return { valid: false, errors }; }
  { const v = obj['course']; if (v !== undefined && !(typeof v === "string")) { errors.push('course invalid'); } }
  { const v = obj['teacher']; if (v !== undefined && !(typeof v === "string")) { errors.push('teacher invalid'); } }
  { const v = obj['students']; if (v !== undefined && !(Array.isArray(v))) { errors.push('students invalid'); } }
  { const v = obj['lessons']; if (v !== undefined && !(Array.isArray(v))) { errors.push('lessons invalid'); } }
  return { valid: errors.length === 0, errors };
}

export function validateLesson(obj) {
  const errors = [];
  if (!obj || typeof obj !== 'object') { errors.push('Value must be an object'); return { valid: false, errors }; }
  { const v = obj['title']; if (v !== undefined && !(typeof v === "string")) { errors.push('title invalid'); } }
  { const v = obj['description']; if (v !== undefined && !(typeof v === "string")) { errors.push('description invalid'); } }
  { const v = obj['order']; if (v !== undefined && !(typeof v === "number" && !Number.isNaN(v))) { errors.push('order invalid'); } }
  { const v = obj['status']; if (v !== undefined && !((v === 'notstarted' || v === 'inprogress' || v === 'completed'))) { errors.push('status invalid'); } }
  { const v = obj['lessonType']; if (v !== undefined && !((v === 'online' || v === 'homework' || v === 'resources'))) { errors.push('lessonType invalid'); } }
  { const v = obj['date']; if (v !== undefined && !((v instanceof Date) || (typeof v === "string" && !Number.isNaN(Date.parse(v))))) { errors.push('date invalid'); } }
  { const v = obj['meetingLink']; if (v !== undefined && !(typeof v === "string")) { errors.push('meetingLink invalid'); } }
  { const v = obj['files']; if (v !== undefined && !(Array.isArray(v))) { errors.push('files invalid'); } }
  { const v = obj['videos']; if (v !== undefined && !(Array.isArray(v))) { errors.push('videos invalid'); } }
  { const v = obj['isActive']; if (v !== undefined && !(typeof v === "boolean")) { errors.push('isActive invalid'); } }
  { const v = obj['classId']; if (v !== undefined && !(typeof v === "string")) { errors.push('classId invalid'); } }
  { const v = obj['exercises']; if (v !== undefined && !(Array.isArray(v))) { errors.push('exercises invalid'); } }
  { const v = obj['badge']; if (v !== undefined && !(typeof v === "string")) { errors.push('badge invalid'); } }
  { const v = obj['duration']; if (v !== undefined && !(typeof v === "number" && !Number.isNaN(v))) { errors.push('duration invalid'); } }
  { const v = obj['userProgress']; if (v !== undefined && !(Array.isArray(v))) { errors.push('userProgress invalid'); } }
  { const v = obj['courseId']; if (v !== undefined && !(typeof v === "string")) { errors.push('courseId invalid'); } }
  { const v = obj['createdBy']; if (v !== undefined && !(typeof v === "string")) { errors.push('createdBy invalid'); } }
  return { valid: errors.length === 0, errors };
}

export function validateExercise(obj) {
  const errors = [];
  if (!obj || typeof obj !== 'object') { errors.push('Value must be an object'); return { valid: false, errors }; }
  { const v = obj['base']; if (v !== undefined && !(v && typeof v === 'object')) { errors.push('base must be object'); } }
  { const v = obj['quiz']; if (v !== undefined && !(v && typeof v === 'object')) { errors.push('quiz must be object'); } }
  { const v = obj['reading']; if (v !== undefined && !(v && typeof v === 'object')) { errors.push('reading must be object'); } }
  { const v = obj['dragAndDrop']; if (v !== undefined && !(v && typeof v === 'object')) { errors.push('dragAndDrop must be object'); } }
  { const v = obj['fillInTheBlanks']; if (v !== undefined && !(v && typeof v === 'object')) { errors.push('fillInTheBlanks must be object'); } }
  return { valid: errors.length === 0, errors };
}
