export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[]  = [
    {slug: "online-booking", name: "Online booking", description: "An e-commerce platform for selling clothing online."},
    {slug: "online-class", name: "Booking online", description: "A online class is usefull."},
    {slug: "boarding-rent", name: "Boarding rent", description: " managing boarding house operations."},
];
export function getProject(slug: string) {
    return projects.find((p) => p.slug === slug);
}