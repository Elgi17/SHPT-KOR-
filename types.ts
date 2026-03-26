
export interface Program {
  id: string;
  name: string;
  icon: string;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  jobs: string[];
  subjects: string[];
  features: string[];
  gallery: { image: string; caption: string }[];
  testimonials: { name: string; role: string; text: string }[];
  stats: { icon: string; number: string; text: string }[];
}

export interface ScheduleHour {
  hour: number;
  teacherId: number;
  type: 'Teori' | 'Praktikë' | 'Projekt';
}

export interface ClassSchedule {
  [className: string]: {
    [day: string]: ScheduleHour[];
  };
}

export interface TeacherMap {
  [id: number]: string;
}

export interface DaySchedule {
  [key: string]: any;
}
