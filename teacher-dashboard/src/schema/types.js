/**
 * @typedef {Object} User
 * @property {string} firstName
 * @property {string} lastName
 * @property {string} email
 * @property {string} password
 * @property {string} phone
 * @property {number} age
 * @property {string} educationGrade
 * @property {'parent' | 'user' | 'admin' | 'teacher'} role
 * @property {string} avatar
 * @property {string} coverImage
 * @property {'beginner' | 'advanced' | 'master' | 'grandMaster'} level
 * @property {number} expPoint
 * @property {string[]} badges
 * @property {object} socialMediaLinks
 * @property {string} language
 * @property {string[]} achievements
 * @property {string[]} enrolledCourses
 * @property {string[]} classes
 * @property {object[]} loginDates
 * @property {number} lastUnreadMessages
 * @property {string} resetCode
 * @property {boolean} isActive
 */

/**
 * @typedef {Object} Course
 * @property {string} title
 * @property {string} description
 * @property {string} instructor
 * @property {object[]} enrolledUsers
 * @property {object[]} units
 * @property {string[]} classes
 * @property {number} price
 * @property {number} duration
 * @property {string} language
 * @property {object} rating
 * @property {string[]} requirements
 * @property {string[]} objectives
 * @property {object} certificate
 * @property {'draft' | 'pending_approval' | 'approved' | 'rejected' | 'published'} status
 * @property {string} adminFeedback
 * @property {string} thumbnail
 * @property {string} category
 * @property {string[]} tags
 * @property {'beginner' | 'intermediate' | 'advanced'} level
 * @property {boolean} isActive
 */

/**
 * @typedef {Object} Class
 * @property {string} course
 * @property {string} teacher
 * @property {string[]} students
 * @property {string[]} lessons
 */

/**
 * @typedef {Object} Lesson
 * @property {string} title
 * @property {string} description
 * @property {number} order
 * @property {'notstarted' | 'inprogress' | 'completed'} status
 * @property {'online' | 'homework' | 'resources'} lessonType
 * @property {string | Date} date
 * @property {string} meetingLink
 * @property {string[]} files
 * @property {string[]} videos
 * @property {boolean} isActive
 * @property {string} classId
 * @property {string[]} exercises
 * @property {string} badge
 * @property {number} duration
 * @property {object[]} userProgress
 * @property {string} courseId
 * @property {string} createdBy
 */

/**
 * @typedef {Object} Exercise
 * @property {object} base
 * @property {object} quiz
 * @property {object} reading
 * @property {object} dragAndDrop
 * @property {object} fillInTheBlanks
 */

/**
 * @typedef {Object} Badge
 * @property {string} title
 * @property {string} image
 * @property {string} description
 * @property {object} criteria
 */

/**
 * @typedef {Object} Notification
 * @property {string} recipient
 * @property {string} sender
 * @property {string} title
 * @property {string} message
 * @property {'course_enrollment' | 'course_approved' | 'course_rejected' | 'lesson_completed' | 'exercise_completed' | 'new_message' | 'live_class_reminder' | 'live_class_started' | 'assignment_due' | 'badge_earned' | 'level_up' | 'course_update' | 'system_announcement' | 'payment_received' | 'certificate_available'} type
 * @property {string} relatedCourse
 * @property {string} relatedLesson
 * @property {string} relatedExercise
 * @property {string} relatedLiveClass
 * @property {string} relatedChat
 * @property {boolean} isRead
 * @property {string | Date} readAt
 * @property {'low' | 'medium' | 'high' | 'urgent'} priority
 * @property {string} actionUrl
 * @property {any} metadata
 * @property {object} channels
 * @property {string | Date} expiresAt
 * @property {boolean} isActive
 */

/**
 * @typedef {Object} Chat
 * @property {'direct' | 'group' | 'support' | 'course'} type
 * @property {string} name
 * @property {string} description
 * @property {object[]} participants
 * @property {string} courseId
 * @property {string[]} supportTeam
 * @property {object} lastMessage
 * @property {boolean} isActive
 * @property {object} settings
 */

/**
 * @typedef {Object} Message
 * @property {string} chatId
 * @property {string} senderId
 * @property {string} content
 * @property {'text' | 'image' | 'file' | 'audio' | 'video' | 'system'} messageType
 * @property {object[]} attachments
 * @property {'sent' | 'delivered' | 'read'} status
 * @property {object[]} readBy
 * @property {string} replyTo
 * @property {object[]} reactions
 * @property {'user_joined' | 'user_left' | 'course_enrollment' | 'assignment_due' | 'class_reminder'} systemMessageType
 * @property {boolean} isEdited
 * @property {string | Date} editedAt
 * @property {boolean} isDeleted
 * @property {string | Date} deletedAt
 */

/**
 * @typedef {Object} LiveClass
 * @property {string} title
 * @property {string} description
 * @property {string} instructor
 * @property {string | Date} scheduledDate
 * @property {number} duration
 * @property {string} meetingLink
 * @property {string} meetingId
 * @property {string} meetingPassword
 * @property {string} content
 * @property {object[]} materials
 * @property {object[]} registeredUsers
 * @property {number} maxParticipants
 * @property {boolean} isRecorded
 * @property {string} recordingUrl
 * @property {'scheduled' | 'live' | 'completed' | 'cancelled'} status
 * @property {string} category
 * @property {string[]} tags
 * @property {string} relatedCourse
 * @property {object[]} feedback
 * @property {object} reminders
 * @property {boolean} isActive
 */

/**
 * @typedef {Object} UserActivity
 * @property {string} userId
 * @property {object[]} loginSessions
 * @property {object[]} courseProgress
 * @property {object} learningStats
 * @property {object[]} upcomingCourses
 * @property {object[]} liveClassesAttended
 * @property {object[]} achievementsEarned
 * @property {object[]} dailyActivities
 * @property {object} goals
 * @property {object} performance
 */

export {};
