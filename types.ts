
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { Video } from '@google/genai';

export enum AppState {
  AUTH,
  DASHBOARD,
  REQUESTS,
  EQUIPMENT,
  EQUIPMENT_CATEGORIES,
  WORK_CENTERS,
  SCHEDULE,
  TEAMS,
  PARTS,
  TEST_ACTIVITY,
  KEYWORDS,
  USERS
}

export enum AspectRatio {
  LANDSCAPE = '16:9',
  PORTRAIT = '9:16',
}

export enum Resolution {
  P720 = '720p',
  P1080 = '1080p',
}

export enum VeoModel {
  VEO_FAST = 'veo-3.1-fast-generate-preview',
  VEO = 'veo-3.1-generate-preview',
}

export enum GenerationMode {
  TEXT_TO_VIDEO = 'Text-to-Video',
  FRAMES_TO_VIDEO = 'Frames-to-Video',
  REFERENCES_TO_VIDEO = 'References-to-Video',
  EXTEND_VIDEO = 'Extend-Video',
}

export interface ImageFile {
  file: File;
  base64: string;
}

export interface VideoFile {
  file: File;
  base64: string;
}

export interface GenerateVideoParams {
  prompt: string;
  model: VeoModel;
  aspectRatio: AspectRatio;
  resolution: Resolution;
  mode: GenerationMode;
  startFrame: ImageFile | null;
  endFrame: ImageFile | null;
  referenceImages: ImageFile[];
  styleImage: ImageFile | null;
  inputVideo: VideoFile | null;
  inputVideoObject: Video | null;
  isLooping: boolean;
}

export type MaintenanceStatus = 'New' | 'In Progress' | 'Repaired' | 'Scrap';
export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';
export type MaintenanceType = 'Corrective' | 'Preventive';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Technician' | 'Manager' | 'Admin';
}

export interface Team {
  id: string;
  name: string;
  members: User[];
  company: string;
}

export interface EquipmentCategory {
  id: string;
  name: string;
}

export interface RequestKeyword {
  id: string;
  keyword: string;
  requestable: boolean;
  categoryId: string;
}

export interface Equipment {
  id: string;
  name: string;
  categoryId: string;
  company: string;
  usedBy: string;
  maintenanceTeamId: string;
  assignedDate: string;
  technicianId: string;
  employee: string;
  department?: string;
  scrapDate?: string;
  location: string;
  workCenterId: string;
  description: string;
  serialNumber: string;
  health: number;
}

export interface MaintenanceRequest {
  id: string;
  subject: string;
  equipmentId: string;
  createdById: string;
  requestDate: string;
  maintenanceType: MaintenanceType;
  teamId: string;
  technicianId: string;
  scheduledDate: string;
  duration: string;
  priority: Priority;
  status: MaintenanceStatus;
  company: string;
  notes?: string;
}

export interface WorkCenter {
  id: string;
  code: string;
  tag: string;
  alternativeWorkCenters: string[];
  costPerHour: number;
  capacityTimeEfficiency: number;
  oeeTarget: number;
}

export interface Part {
  id: string;
  code: string;
  name: string;
  workCenterId: string;
  cost: number;
  quantity: number;
  oeeTarget: number;
}

export interface TestActivity {
  id: string;
  equipmentId: string;
  testType: string;
  date: string;
  result: 'Pass' | 'Fail' | 'Pending';
  comment: string;
}
