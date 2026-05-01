export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  family: string;
  category: PlantCategory;
  description: string;
  image: string;
  care: PlantCare;
  toxicity: ToxicityInfo;
  origin: string;
  commonDiseases: string[];
  tags: string[];
}

export type PlantCategory =
  | 'indoor'
  | 'outdoor'
  | 'succulent'
  | 'herb'
  | 'flower'
  | 'tree'
  | 'mushroom'
  | 'vegetable'
  | 'fruit'
  | 'aquatic';

export interface PlantCare {
  light: 'low' | 'medium' | 'bright' | 'direct';
  waterFrequency: number; // days between watering
  humidity: 'low' | 'medium' | 'high';
  temperature: { min: number; max: number };
  soil: string;
  fertilizeFrequency: number; // days between fertilizing
  pruningFrequency: number; // days between pruning
  tips: string[];
}

export interface ToxicityInfo {
  toxic: boolean;
  toxicToHumans: boolean;
  toxicToPets: boolean;
  details: string;
  severity: 'none' | 'mild' | 'moderate' | 'severe';
}

export interface IdentifiedPlant {
  id: string;
  plant: Plant;
  identifiedAt: string;
  imageUrl: string;
  confidence: number;
  notes: string;
  healthStatus: HealthStatus;
  healthHistory: HealthRecord[];
  collectionId?: string;
}

export type HealthStatus = 'excellent' | 'good' | 'fair' | 'poor' | 'critical';

export interface HealthRecord {
  date: string;
  status: HealthStatus;
  notes: string;
}

export interface Disease {
  id: string;
  name: string;
  type: 'disease' | 'pest' | 'deficiency';
  symptoms: string[];
  description: string;
  treatment: string[];
  prevention: string[];
  severity: 'low' | 'medium' | 'high';
  image: string;
}

export interface DiagnosticResult {
  disease: Disease;
  confidence: number;
  matchedSymptoms: string[];
}

export interface CareReminder {
  id: string;
  plantId: string;
  plantName: string;
  type: 'water' | 'fertilize' | 'prune' | 'repot' | 'rotate';
  frequency: number;
  lastDone: string;
  nextDue: string;
  enabled: boolean;
}

export interface PlantCollection {
  id: string;
  name: string;
  description: string;
  plantIds: string[];
  createdAt: string;
  color: string;
  icon: string;
}

export interface DailyTip {
  id: string;
  title: string;
  content: string;
  category: 'care' | 'curiosity' | 'seasonal' | 'beginner' | 'advanced';
  image: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  content: string;
  image?: string;
  plantName?: string;
  likes: number;
  comments: CommunityComment[];
  createdAt: string;
  liked: boolean;
}

export interface CommunityComment {
  id: string;
  author: string;
  avatar: string;
  content: string;
  createdAt: string;
}

export type AppPage =
  | 'home'
  | 'identify'
  | 'diagnostic'
  | 'my-plants'
  | 'database'
  | 'care'
  | 'community'
  | 'tips';
