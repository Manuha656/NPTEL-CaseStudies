import express from "express";
import { InMemoryCourseRepository } from "./repositories/InMemoryCourseRepository.js";
import { CourseService } from "./services/CourseService.js";

const app = express();
app.use(express.json());

const repo = new InMemoryCourseRepository();
const service = new CourseService(repo);

app.post("/courses/:id/enroll", async (req, res) => {
  try {
    const result = await service.enroll(String(req.params.id), req.body.studentId);
    res.json(result);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.get("/students/:id/courses", async (req, res) => {
  const courses = await service.getStudentCourses(String(req.params.id));
  res.json(courses);
});

app.delete("/admin/courses/:id", async (req, res) => {
  try {
    const result = await service.deleteCourse(String(req.params.id));
    res.json(result);
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
