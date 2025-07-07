import { users, consultations, projects, type User, type InsertUser, type Consultation, type InsertConsultation, type Project, type InsertProject } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createConsultation(consultation: InsertConsultation): Promise<Consultation>;
  getConsultations(): Promise<Consultation[]>;
  
  getProjects(): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private consultations: Map<number, Consultation>;
  private projects: Map<number, Project>;
  private currentUserId: number;
  private currentConsultationId: number;
  private currentProjectId: number;

  constructor() {
    this.users = new Map();
    this.consultations = new Map();
    this.projects = new Map();
    this.currentUserId = 1;
    this.currentConsultationId = 1;
    this.currentProjectId = 1;
    
    // Initialize with sample projects
    this.initializeSampleProjects();
  }

  private initializeSampleProjects() {
    const sampleProjects: Project[] = [
      {
        id: 1,
        title: "2BHK at Rajyog Heights",
        description: "Modern kitchen design with contemporary finishes",
        location: "Rajyog Heights, Mumbai",
        imageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Kitchen",
        completionDate: new Date("2024-01-15"),
      },
      {
        id: 2,
        title: "3BHK at Dosti Eastern Bay",
        description: "Contemporary living space with elegant interiors",
        location: "Dosti Eastern Bay, Wadala",
        imageUrl: "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Living Room",
        completionDate: new Date("2024-02-20"),
      },
      {
        id: 3,
        title: "2BHK Sheth Avalon",
        description: "Elegant bedroom suite with luxury finishes",
        location: "Sheth Avalon, Mumbai",
        imageUrl: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Bedroom",
        completionDate: new Date("2024-03-10"),
      },
      {
        id: 4,
        title: "Kitchen Renovation at Raheja Heights",
        description: "Complete kitchen transformation with modern appliances",
        location: "Raheja Heights, Mumbai",
        imageUrl: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Kitchen",
        completionDate: new Date("2024-04-05"),
      },
      {
        id: 5,
        title: "Luxury Bathroom Design",
        description: "Premium bathroom renovation with spa-like features",
        location: "Luxury Residence, Mumbai",
        imageUrl: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Bathroom",
        completionDate: new Date("2024-05-12"),
      },
      {
        id: 6,
        title: "Modern Home Office",
        description: "Productive workspace with ergonomic design",
        location: "Modern Home, Mumbai",
        imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        category: "Office",
        completionDate: new Date("2024-06-18"),
      },
    ];

    sampleProjects.forEach(project => {
      this.projects.set(project.id, project);
    });
    this.currentProjectId = sampleProjects.length + 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createConsultation(insertConsultation: InsertConsultation): Promise<Consultation> {
    const id = this.currentConsultationId++;
    const consultation: Consultation = { 
      ...insertConsultation, 
      id,
      budget: insertConsultation.budget || null,
      message: insertConsultation.message || null,
      createdAt: new Date()
    };
    this.consultations.set(id, consultation);
    return consultation;
  }

  async getConsultations(): Promise<Consultation[]> {
    return Array.from(this.consultations.values());
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = this.currentProjectId++;
    const project: Project = { 
      ...insertProject, 
      id,
      completionDate: insertProject.completionDate || null
    };
    this.projects.set(id, project);
    return project;
  }
}

export const storage = new MemStorage();
