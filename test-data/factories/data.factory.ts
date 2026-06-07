export interface TodoItem {
  text: string;
  completed: boolean;
}

export interface UserData {
  id: number;
  name: string;
  email: string;
}

export interface PostData {
  title: string;
  body: string;
  userId: number;
}

let todoCounter = 0;

export function buildTodoItem(overrides: Partial<TodoItem> = {}): TodoItem {
  todoCounter += 1;
  return {
    text: `Todo item ${todoCounter}`,
    completed: false,
    ...overrides,
  };
}

export function buildUser(overrides: Partial<UserData> = {}): UserData {
  todoCounter += 1;
  return {
    id: todoCounter,
    name: `User ${todoCounter}`,
    email: `user${todoCounter}@example.com`,
    ...overrides,
  };
}

export function buildPost(overrides: Partial<PostData> = {}): PostData {
  return {
    title: 'Default Post Title',
    body: 'Default post body content',
    userId: 1,
    ...overrides,
  };
}
