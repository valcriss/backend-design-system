export type RequestStatus = 'pending' | 'review' | 'approved';

export interface Request {
  id: string;
  subject: string;
  team: string;
  date: string;
  status: RequestStatus;
  description: string;
  priority?: string;
  effort?: number;
  progress?: number;
  attachments?: string[];
  notify?: boolean;
  tags?: string[];
}

// Fictitious data, local to the demo.
export const initialRequests: Request[] = [
  { id: 'DEM-1048', progress: 20, subject: 'Accès à l’environnement de recette', team: 'Équipe Plateforme', date: '2026-12-18', status: 'pending', description: 'Ouverture des accès pour la prochaine campagne de recette.' },
  { id: 'DEM-1047', progress: 65, subject: 'Renouvellement de certificat', team: 'Équipe Infrastructure', date: '2026-12-17', status: 'review', description: 'Renouveler le certificat du service de gestion interne.' },
  { id: 'DEM-1046', progress: 100, subject: 'Création d’un espace projet', team: 'Équipe Produit', date: '2026-12-16', status: 'approved', description: 'Préparer un nouvel espace pour le suivi des livraisons.' },
  { id: 'DEM-1045', progress: 10, subject: 'Export du rapport mensuel', team: 'Équipe Pilotage', date: '2026-12-15', status: 'pending', description: 'Mettre à disposition le rapport mensuel de suivi.' },
  { id: 'DEM-1044', progress: 75, subject: 'Validation du dossier technique', team: 'Équipe Sécurité', date: '2026-12-14', status: 'review', description: 'Relire le dossier avant sa prochaine mise en production.' },
];
