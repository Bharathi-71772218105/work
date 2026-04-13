// Sample Data for POC
// In real app, this would come from backend API

const sampleData = {
    users: [
        { id: 1, name: 'John Student', email: 'student1@email.com', role: 'student', assignmentsSubmitted: 3 },
        { id: 2, name: 'Jane Faculty', email: 'faculty1@email.com', role: 'faculty', assignmentsGraded: 15 },
        { id: 3, name: 'Admin User', email: 'admin@email.com', role: 'admin', totalUsers: 50 }
    ],
    
    assignments: [
        {
            id: 1,
            title: 'Project 1: HTML/CSS Layout',
            description: 'Build responsive layout using flex/grid.',
            dueDate: '2024-10-15',
            course: 'Web Dev 101',
            status: 'pending',
            submittedBy: null,
            grade: null,
            file: null,
            feedback: ''
        },
        {
            id: 2,
            title: 'Quiz 1: JavaScript Basics',
            description: 'Complete the JS quiz on arrays/functions.',
            dueDate: '2024-10-10',
            course: 'Web Dev 101',
            status: 'late',
            submittedBy: 'John Student',
            grade: null,
            file: 'quiz1.js',
            feedback: ''
        },
        {
            id: 3,
            title: 'Essay: Web Accessibility',
            description: 'Write 1000 word essay on WCAG standards.',
            dueDate: '2024-10-20',
            course: 'UX Design',
            status: 'submitted',
            submittedBy: 'John Student',
            grade: 'A',
            file: 'essay.docx',
            feedback: 'Excellent work, great examples!'
        },
        {
            id: 4,
            title: 'Midterm Exam',
            description: 'Comprehensive exam covering all topics.',
            dueDate: '2024-10-25',
            course: 'Web Dev 101',
            status: 'pending',
            submittedBy: null,
            grade: null,
            file: null,
            feedback: ''
        },
        {
            id: 5,
            title: 'Group Project Presentation',
            description: 'Prepare 15min presentation.',
            dueDate: '2024-11-01',
            course: 'UX Design',
            status: 'graded',
            submittedBy: 'Team A',
            grade: 'B',
            file: 'presentation.pptx',
            feedback: 'Good content, improve slides design.'
        }
    ],
    
    calendarEvents: [
        { date: '2024-10-15', title: 'Project 1 Due', type: 'assignment' },
        { date: '2024-10-20', title: 'Essay Due', type: 'assignment' },
        { date: '2024-10-25', title: 'Midterm Exam', type: 'exam' },
        { date: '2024-11-01', title: 'Group Presentation', type: 'assignment' }
    ]
};

// Helper function for overdue check (status param removed as it's assignment-specific)
function isOverdue(dueDate, status) {
    const today = new Date();
    const due = new Date(dueDate);
    return today > due && ['pending', 'submitted'].includes(status);
}
