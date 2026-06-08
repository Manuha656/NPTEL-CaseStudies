import { ICourseRepository } from "../repositories/interfaces/ICourseRepository.js";

export class CourseService {
  constructor(private repo: ICourseRepository) {}

  async enroll(courseId: string, studentId: string) {
    const course = await this.repo.findById(courseId);
    if (!course) throw new Error("Course not found");
    if (course.students.length >= course.capacity) throw new Error("Course full");

    await this.repo.enrollStudent(courseId, studentId);
    return { message: "Enrolled successfully" };
  }

  async getStudentCourses(studentId: string) {
    return this.repo.findByStudentId(studentId);
  }

  async deleteCourse(courseId: string) {
    const course = await this.repo.findById(courseId);
    if (!course) throw new Error("Course not found");
    await this.repo.delete(courseId);
    return { message: "Course deleted" };
  }
}
