export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[]  = [
    {slug: "online-clothing", name: "Online Clothing", description: "An e-commerce platform for selling clothing online."},
    {slug: "booking-system", name: "Booking System", description: "A simple booking system for managing reservations."},
    {slug: "boarding-house", name: "Boarding House", description: "A platform for managing boarding house operations."},
];
export function getProject(slug: string) {
    return projects.find((p) => p.slug === slug);
}