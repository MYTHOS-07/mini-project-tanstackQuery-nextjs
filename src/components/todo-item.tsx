"use client";

import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { Checkbox } from "./ui/checkbox";
import { Trash } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTodo, toggleTodo } from "@/actions/todo-action";
import { toast } from "sonner";

interface Todo {
  _id: string;
  title: string;
  completed: boolean;
}

interface TodoItemProps {
  todo: Todo;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const queryClient = useQueryClient();

  const { mutate: toggle } = useMutation({
    mutationFn: async ({ id, completed }: { id: string; completed: boolean }) =>
      toggleTodo(id, completed),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const { mutate: remove } = useMutation({
    mutationFn: async ({ id }: { id: string }) => deleteTodo(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      toast.success("todo Deleted successfully");
    },
    onError: (error) => {
      console.error(error);
    },
  });

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded shadow">
      <div className="flex items-center gap-3">
        <Checkbox
          checked={todo.completed}
          onCheckedChange={(checked) =>
            toggle({ id: todo._id, completed: Boolean(checked) })
          }
          id={`todo-${todo._id}`}
        />
        <label
          htmlFor={`todo-${todo._id}`}
          className={cn(
            "text-lg leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer",
            todo.completed && "line-through text-muted-foreground",
          )}
        >
          {todo.title}
        </label>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="destructive"
          size="sm"
          className="border rounded-sm shadow-sm hover:shadow-md transition-shadow"
          onClick={() => remove({ id: todo._id })}
        >
          <Trash />
        </Button>
      </div>
    </div>
  );
};
