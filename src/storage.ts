import {readFile , writeFile} from "fs/promises";
import type { Task } from "./types.js";

const FILE_PATH = "task.json";

export async function loadTask(): Promise<Task[]> {
    try {
        const content = await readFile (FILE_PATH, "utf-8");
        return JSON.parse(content) as Task[];
    } catch {
        return [];
    }
}

export async function saveTask(tasks: Task[]): Promise<void> {
    await writeFile(FILE_PATH, JSON.stringify(tasks, null, 2), "utf-8");
}