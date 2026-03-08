import { Money } from "./tender.model";

export interface Project {
  id: number;
  name: string;
  description: string;
  tenderId: number;
  status: ProjectStatus;
  startDate: Date;
  endDate?: Date;
  budget: Money;
  createdAt: Date;
  updatedAt?: Date;
}

export interface ProjectStatus {
  id: number;
  code: string;
  name: string;
  description: string;
}

export enum ProjectStage {
  Planning = "Planning",
  Execution = "Execution",
  Monitoring = "Monitoring",
  Closure = "Closure",
}
