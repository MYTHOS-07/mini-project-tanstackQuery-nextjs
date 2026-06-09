"use server";

import { connectDB } from "@/lib/db";
import { Todo } from "@/lib/models/todo";
import { todoSchema } from "@/lib/schemas/todo-schema";
import { success, z } from "zod";

type TodoInput = z.infer<typeof todoSchema>;

interface AddTodoResponse {
  error?: string;
  todo?: TodoInput;
}

export async function addTodo(data: unknown): Promise<AddTodoResponse> {
  await connectDB();

  const validatedFields = todoSchema.safeParse(data);

  if (!validatedFields.success) {
    return { error: "Invalid fields" };
  }

  try {
    const newTodo = await Todo.create(validatedFields.data);

    return { todo: JSON.parse(JSON.stringify(newTodo)) };
  } catch (error) {
    console.error("Failed to create todo:", error);
    return { error: "Failed to create todo" };
  }
}

export async function getTodos() {
  await connectDB();

  try {
    const todos = await Todo.find({}).sort({ createdAt: -1 });

    return JSON.parse(JSON.stringify(todos));
  } catch (error) {
    console.error("Failed to load todo:", error);
    return { error: "Failed to load todo" };
  }
}

export async function toggleTodo(id: string, completed: boolean) {
  await connectDB();

  try {
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { completed },
      { new: true },
    );

    return JSON.parse(JSON.stringify(updatedTodo));
  } catch (error) {
    console.error("Failed to toggle todo:", error);
    return { error: "Failed to toggle todo" };
  }
}

export async function deleteTodo(id: string) {
  await connectDB();

  try {
    await Todo.findByIdAndDelete(id);

    return {
      success: true,
    };
  } catch (error) {
    console.error("Failed to delete todo:", error);
    return { error: "Failed to delete todo" };
  }
}
