"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Список викладачів
const professors = [
    { id: 1, name: "Ivan Petrenko", department: "Computer Science" },
    { id: 2, name: "Oksana Shevchenko", department: "Mathematics" },
    { id: 3, name: "Petro Ivanov", department: "Physics" }
];
// Список аудиторій
const classrooms = [
    { number: "101A", capacity: 30, hasProjector: true },
    { number: "202B", capacity: 25, hasProjector: false },
    { number: "303C", capacity: 40, hasProjector: true }
];
// Курси з додатковою властивістю isMandatory
const courses = [
    { id: 1, name: "Mathematics", type: "Lecture", isMandatory: true },
    { id: 2, name: "Physics Lab", type: "Lab", isMandatory: false },
    { id: 3, name: "Computer Science Seminar", type: "Seminar", isMandatory: true }
];
// Розклад занять із додатковою властивістю studentCount
const schedule = [
    { courseId: 1, professorId: 2, classroomNumber: "101A", dayOfWeek: "Monday", timeSlot: "8:30-10:00", studentCount: 28 },
    { courseId: 2, professorId: 3, classroomNumber: "202B", dayOfWeek: "Tuesday", timeSlot: "10:15-11:45", studentCount: 22 },
    { courseId: 3, professorId: 1, classroomNumber: "303C", dayOfWeek: "Wednesday", timeSlot: "12:15-13:45", studentCount: 35 }
];
// Перевірка конфліктів для уроку: чи зайнята аудиторія або викладач
function validateLesson(lesson) {
    // Перевірка конфлікту аудиторії
    const classroomConflict = schedule.find(l => l.classroomNumber === lesson.classroomNumber &&
        l.dayOfWeek === lesson.dayOfWeek &&
        l.timeSlot === lesson.timeSlot);
    if (classroomConflict)
        return { type: "ClassroomConflict", lessonDetails: classroomConflict };
    // Перевірка конфлікту викладача
    const professorConflict = schedule.find(l => l.professorId === lesson.professorId &&
        l.dayOfWeek === lesson.dayOfWeek &&
        l.timeSlot === lesson.timeSlot);
    if (professorConflict)
        return { type: "ProfessorConflict", lessonDetails: professorConflict };
    return null; // Конфліктів немає
}
// Додавання нового уроку з перевіркою
function addLesson(lesson) {
    const classroom = classrooms.find(c => c.number === lesson.classroomNumber);
    if (!classroom) {
        console.log(`Classroom ${lesson.classroomNumber} does not exist.`);
        return false;
    }
    // Перевірка чи не перевищуємо місткість аудиторії
    if (lesson.studentCount > classroom.capacity) {
        console.log(`Too many students (${lesson.studentCount}) for classroom ${lesson.classroomNumber} (capacity: ${classroom.capacity})`);
        return false;
    }
    // Перевірка конфліктів
    const conflict = validateLesson(lesson);
    if (conflict) {
        console.log(`Cannot schedule lesson due to ${conflict.type}`);
        return false;
    }
    // Додаємо урок у розклад
    schedule.push(lesson);
    console.log(`Lesson for courseId ${lesson.courseId} scheduled successfully with ${lesson.studentCount} students.`);
    return true;
}
// Функція для обчислення завантаженості аудиторії
function getClassroomUtilization(classroomNumber) {
    const allTimeSlots = ["8:30-10:00", "10:15-11:45", "12:15-13:45", "14:00-15:30", "15:45-17:15"];
    const allDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
    // Загальна кількість можливих слотів на тиждень
    const totalSlots = allTimeSlots.length * allDays.length;
    // Кількість зайнятих слотів
    const occupiedSlots = schedule.filter(l => l.classroomNumber === classroomNumber).length;
    return (occupiedSlots / totalSlots) * 100;
}
//Зміна аудиторії для заняття 
function reassignClassroom(lessonId, newClassroomNumber) {
    const lesson = schedule.find(l => l.courseId === lessonId);
    if (!lesson)
        return false;
    //чи існує нова аудиторія
    const classroom = classrooms.find(c => c.number === newClassroomNumber);
    if (!classroom)
        return false;
    //чи вистачає місця для студентів
    if (lesson.studentCount > classroom.capacity) {
        console.log(`Cannot reassign: ${classroom.number} too small for ${lesson.studentCount} students`);
        return false;
    }
    //чи немає конфлікту часу
    const conflict = schedule.find(l => l.classroomNumber === newClassroomNumber &&
        l.dayOfWeek === lesson.dayOfWeek &&
        l.timeSlot === lesson.timeSlot);
    if (conflict)
        return false;
    lesson.classroomNumber = newClassroomNumber;
    console.log(`Lesson ${lessonId} reassigned to ${newClassroomNumber}`);
    return true;
}
// Скасування заняття з розкладу
function cancelLesson(lessonId) {
    const index = schedule.findIndex(l => l.courseId === lessonId);
    if (index === -1) {
        console.log(`Lesson with id ${lessonId} not found.`);
        return;
    }
    const removed = schedule.splice(index, 1)[0];
    console.log(`Lesson ${removed.courseId} canceled.`);
}
//Визначає найпопулярніший тип занять
//Використовує лічильник і сортування для визначення максимуму
function getMostPopularCourseType() {
    const count = { Lecture: 0, Seminar: 0, Lab: 0, Practice: 0 };
    schedule.forEach(l => {
        const course = courses.find(c => c.id === l.courseId);
        if (course)
            count[course.type]++;
    });
    // Конвертуємо в масив [CourseType, number] для сортування
    const entries = Object.entries(count);
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0][0];
}
// робота коду 
console.log("=== Завантаженість аудиторій ===");
classrooms.forEach(c => {
    console.log(`${c.number}: ${getClassroomUtilization(c.number).toFixed(1)}%`);
});
console.log("\n=== Найпопулярніший тип занять ===");
console.log(getMostPopularCourseType());
console.log("\n=== Додавання нового уроку ===");
addLesson({
    courseId: 2,
    professorId: 2,
    classroomNumber: "101A",
    dayOfWeek: "Thursday",
    timeSlot: "14:00-15:30",
    studentCount: 20
});
console.log("\n=== Спроба додати урок з конфліктом аудиторії ===");
addLesson({
    courseId: 3,
    professorId: 1,
    classroomNumber: "101A",
    dayOfWeek: "Monday",
    timeSlot: "8:30-10:00",
    studentCount: 15
});
console.log("\n=== Зміна аудиторії заняття ===");
reassignClassroom(1, "303C");
console.log("\n=== Скасування заняття ===");
cancelLesson(3);
console.log("\n=== Остаточний розклад ===");
schedule.forEach(l => {
    const course = courses.find(c => c.id === l.courseId);
    const prof = professors.find(p => p.id === l.professorId);
    console.log(`Course: ${course === null || course === void 0 ? void 0 : course.name} (${course === null || course === void 0 ? void 0 : course.type}), Professor: ${prof === null || prof === void 0 ? void 0 : prof.name}, Room: ${l.classroomNumber}, Day: ${l.dayOfWeek}, Time: ${l.timeSlot}, Students: ${l.studentCount}`);
});
