type Learner = { id: string; quizzesCompleted: number };
type Instructor = { id: string; coursesTaught: number };
type Admin = { id: string; accessLevel: "basic" | "super" };

type InstructorOrAdmin = Instructor | Admin

type Assignments = { title: string; dueDate: Date; points: number; }

type ReadonlyAssignment = Readonly<Assignments>;

type LearnerStats = { quizzes: number; videos: number; assignments: number; }

type StatsAsStrings = { [K in keyof LearnerStats]: string; };