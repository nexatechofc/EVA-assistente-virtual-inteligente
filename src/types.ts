export interface Employee {
  id: string;
  name: string;
  role: string;
  tasks: EmployeeTask[];
  avatar: string;
}

export interface EmployeeTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: 'baixa' | 'media' | 'alta';
  assignee: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  time: string;
  date: string;
  priority: 'baixa' | 'media' | 'alta';
  assignee: string;
  description: string;
  location?: string;
}

export interface Goal {
  id: string;
  title: string;
  target: string;
  current: string;
  progress: number;
  deadline: string;
  priority: 'baixa' | 'media' | 'alta';
}

export interface UserAccount {
  name: string;
  email: string;
  company: string;
  manager: string;
}
