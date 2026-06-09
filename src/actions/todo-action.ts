"use server";

import { connectDB } from "@/lib/db";
import { Todo } from "@/lib/models/todo";
import { todoSchema } from "@/lib/schemas/todo-schema";
import { z } from "zod";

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
