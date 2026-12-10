import { loadTask, saveTask } from "./storage.js";
import type { Task } from "./types.js";

const tasks = await loadTask();

const newTask: Task = {
    id: tasks.length + 1,
    title: "Tester la sauvegarde",
    done: false,
    priority: "medium",
    createdAt: new Date().toISOString(),
};
tasks.push(newTask);
await saveTask(tasks);

console.log(newTask);
console.log(`Il y a maintenant ${tasks.length} tâche(s).`);