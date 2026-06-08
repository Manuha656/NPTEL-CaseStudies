import { Course } from "../models/Course.js";
import { ICourseRepository } from "./interfaces/ICourseRepository.js";

export class InMemoryCourseRepository implements ICourseRepository {
  private courses: Course[] = [
    { id: "1", name: "Physics", capacity: 2, students: [] },
    { id: "2", name: "Math", capacity: 3, students: [] }
  ];

  async findAll() {
    return this.courses;
  }

  async findById(id: string) {
    return this.courses.find(c => c.id === id) || null;
  }

  async save(course: Course) {
    const index = this.courses.findIndex(c => c.id === course.id);
    if (index >= 0) this.courses[index] = course;
    else this.courses.push(course);
  }

  async enrollStudent(courseId: string, studentId: string) {
    const course = await this.findById(courseId);
    if (course && !course.students.includes(studentId)) {
      course.students.push(studentId);
      await this.save(course);
    }
  }

  async findByStudentId(studentId: string) {
    return this.courses.filter(c => c.students.includes(studentId));
  }

  async delete(courseId: string) {
    this.courses = this.courses.filter(c => c.id !== courseId);
  }
}
