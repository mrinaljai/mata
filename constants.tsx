
import React from 'react';
import { Milestone, DocumentFile, Announcement, Officer, Testimonial } from './types';

export const COLORS = {
  PRIMARY_ORANGE: '#EA580C',
  WHITE: '#FFFFFF',
  DARK_BLUE: '#1E3A8A', // Kept for small accents like in the cog of the logo
};

export const ANNOUNCEMENTS: Announcement[] = [
  { id: '1', text: 'MATA Annual General Meeting scheduled for next month.', date: '2024-05-20' },
  { id: '2', text: 'New layout plans for Sector 4 available in Downloads.', date: '2024-05-18' },
  { id: '3', text: 'Join our WhatsApp community for instant updates.', date: '2024-05-15' },
];

export const PROGRESS_MILESTONES: Milestone[] = [
  { id: '1', title: 'Land Acquisition', date: '2020-01', description: 'Acquisition of primary land parcels.', status: 'Completed', progress: 100 },
  { id: '2', title: 'Infrastructure Setup', date: '2021-06', description: 'Roads, electricity, and water lines.', status: 'Completed', progress: 100 },
  { id: '3', title: 'Main Gate Construction', date: '2023-12', description: 'Grand entry gate completion.', status: 'Completed', progress: 100 },
  { id: '4', title: 'Sector A Commercial Hub', date: '2024-03', description: 'Development of primary trade zone.', status: 'In Progress', progress: 75 },
  { id: '5', title: 'Community Center', date: '2024-08', description: 'Social and business meeting area.', status: 'Planned', progress: 10 },
];

export const DOCUMENTS: DocumentFile[] = [
  { id: '1', name: 'Market Brochure 2024', type: 'PDF', size: '2.4 MB', url: '#', category: 'Brochure' },
  { id: '2', name: 'Master Layout Plan', type: 'PDF', size: '5.1 MB', url: '#', category: 'Map' },
  { id: '3', name: 'Association Bylaws', type: 'PDF', size: '1.2 MB', url: '#', category: 'Policy' },
  { id: '4', name: 'Plot Allotment Policy', type: 'PDF', size: '800 KB', url: '#', category: 'Policy' },
];

export const COMMITTEE: Officer[] = [
  { 
    name: 'Shri Rajesh Gupta', 
    position: 'President', 
    image: 'https://picsum.photos/seed/p1/400/400',
    message: 'It is my privilege to lead this association as we build Rajasthan\'s future trading hub.'
  },
  { 
    name: 'Shri Anil Sharma', 
    position: 'General Secretary', 
    image: 'https://picsum.photos/seed/p2/400/400',
    message: 'MATA is committed to transparency and world-class facilities for every member.'
  },
  { name: 'Shri Vikram Singh', position: 'Treasurer', image: 'https://picsum.photos/seed/p3/400/400' },
  { name: 'Shri Manoj Jain', position: 'Vice President', image: 'https://picsum.photos/seed/p4/400/400' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sunil Verma",
    role: "Owner, Verma Cement",
    content: "MATA has transformed our outlook on organized trading. The facilities are unmatched.",
    image: "https://picsum.photos/seed/t1/100/100"
  },
  {
    name: "Mehul Chawla",
    role: "Proprietor, Chawla Hardware",
    content: "The support from the association during our plot allotment was incredible.",
    image: "https://picsum.photos/seed/t2/100/100"
  }
];
