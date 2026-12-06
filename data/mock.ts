export interface Guest {
  id: string;
  name: string;
  email: string;
  side: "Family" | "Friends" | "Work";
  status: "Confirmed" | "Pending" | "Declined";
  table: string;
}

export interface Vendor {
  id: string;
  name: string;
  type: string;
  price: number;
  status: "Booked" | "Shortlisted" | "Considering";
  rating: string;
}

export interface Task {
  id: string;
  title: string;
  category: string;
  done: boolean;
}

export interface BudgetItem {
  id: string;
  category: string;
  amount: number;
}

export const guests: Guest[] = [
  { id: "g1", name: "Ayesha Khan", email: "ayesha@example.com", side: "Family", status: "Confirmed", table: "Rose 01" },
  { id: "g2", name: "Sara Ahmed", email: "sara@example.com", side: "Friends", status: "Confirmed", table: "Rose 02" },
  { id: "g3", name: "Hassan Ali", email: "hassan@example.com", side: "Work", status: "Pending", table: "TBD" },
  { id: "g4", name: "Maham Raza", email: "maham@example.com", side: "Friends", status: "Pending", table: "TBD" },
  { id: "g5", name: "Zara Malik", email: "zara@example.com", side: "Family", status: "Confirmed", table: "Rose 01" },
  { id: "g6", name: "Daniyal Shah", email: "daniyal@example.com", side: "Friends", status: "Declined", table: "—" },
  { id: "g7", name: "Hiba Noor", email: "hiba@example.com", side: "Family", status: "Confirmed", table: "Rose 03" },
  { id: "g8", name: "Usman Tariq", email: "usman@example.com", side: "Work", status: "Pending", table: "TBD" },
  { id: "g9", name: "Mina Qureshi", email: "mina@example.com", side: "Friends", status: "Confirmed", table: "Rose 02" },
  { id: "g10", name: "Ali Hamza", email: "ali@example.com", side: "Family", status: "Pending", table: "TBD" },
  { id: "g11", name: "Laiba Aslam", email: "laiba@example.com", side: "Friends", status: "Confirmed", table: "Rose 03" },
  { id: "g12", name: "Omar Siddiqui", email: "omar@example.com", side: "Work", status: "Pending", table: "TBD" },
  { id: "g13", name: "Noor Fatima", email: "noor@example.com", side: "Friends", status: "Confirmed", table: "Rose 04" },
  { id: "g14", name: "Mariam Iqbal", email: "mariam@example.com", side: "Family", status: "Confirmed", table: "Rose 01" },
  { id: "g15", name: "Rayyan Malik", email: "rayyan@example.com", side: "Friends", status: "Pending", table: "TBD" },
];

export const vendors: Vendor[] = [
  { id: "v1", name: "The Ivory Bloom", type: "Florist", price: 85000, status: "Shortlisted", rating: "4.9" },
  { id: "v2", name: "Velvet Frame Studio", type: "Photography", price: 160000, status: "Booked", rating: "5.0" },
  { id: "v3", name: "Maison Lumière", type: "Venue", price: 450000, status: "Booked", rating: "4.8" },
  { id: "v4", name: "Saffron & Silk", type: "Catering", price: 280000, status: "Considering", rating: "4.7" },
  { id: "v5", name: "The Golden Note", type: "Music", price: 65000, status: "Shortlisted", rating: "4.8" },
  { id: "v6", name: "Petal & Pearl", type: "Makeup", price: 55000, status: "Considering", rating: "4.9" },
];

export const tasks: Task[] = [
  { id: "t1", title: "Confirm the wedding venue", category: "Venue", done: true },
  { id: "t2", title: "Finalize the guest list", category: "Guests", done: true },
  { id: "t3", title: "Book the photographer", category: "Vendor", done: true },
  { id: "t4", title: "Choose the floral concept", category: "Décor", done: false },
  { id: "t5", title: "Send invitations", category: "Guests", done: false },
  { id: "t6", title: "Finalize the menu tasting", category: "Food", done: false },
  { id: "t7", title: "Confirm ceremony music", category: "Music", done: false },
  { id: "t8", title: "Arrange guest transport", category: "Logistics", done: false },
  { id: "t9", title: "Prepare the seating chart", category: "Guests", done: false },
  { id: "t10", title: "Confirm the final timeline", category: "Planning", done: false },
];

export const budgetItems: BudgetItem[] = [
  { id: "b1", category: "Venue & styling", amount: 450000 },
  { id: "b2", category: "Catering", amount: 280000 },
  { id: "b3", category: "Photography", amount: 160000 },
  { id: "b4", category: "Florals", amount: 85000 },
  { id: "b5", category: "Music & entertainment", amount: 65000 },
  { id: "b6", category: "Beauty & attire", amount: 120000 },
];
