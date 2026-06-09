"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getTodos } from "@/actions/todo-action";
import { Loader2 } from "lucide-react";
import { TodoItem } from "./todo-item";

export interface Todo {
  _id: string;
  title: string;
  completed: boolean;
}

const TodoList: React.FC = () => {
  const {
    data: todos,
    isPending,
    error,
  } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: getTodos,
  });

  if (isPending) {
    return <Loader2 className="animate-spin" />;
  }

  if (error) {
    return <p className="text-red-500">Failed to load todos</p>;
  }

  if (!todos || todos.length === 0) {
    return (
      <div className="text-center p-8 text-muted">
        No Task yet, add one to get started
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {todos?.map((todo) => (
        <TodoItem key={todo._id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
