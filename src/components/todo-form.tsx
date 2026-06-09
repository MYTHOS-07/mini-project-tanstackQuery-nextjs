"use client";

import { useState, FormEvent } from "react";
import { Button } from "./ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTodo } from "@/actions/todo-action";
import { toast } from "sonner";

interface TodoInput {
  title: string;
}

export const TodoForm: React.FC = () => {
  const [title, setTitle] = useState<string>("");
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (data: TodoInput) => await addTodo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      toast.success("Todo added successfully");
      setTitle("");
    },
    onError: () => {
      toast.error("Failed to add Todo");
    },
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    mutation.mutate(
      { title },
      {
        onSuccess: () => {
          setTitle(" ");
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex justify-around">
      <input
        type="text"
        placeholder="Add new task"
        className="task bg-p2 mb-8 "
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={mutation.isPending}
      />
      <Button type="submit" className="mr-2 " disabled={mutation.isPending}>
        {mutation.isPending ? "Adding..." : "Add"}
      </Button>
    </form>
  );
};
