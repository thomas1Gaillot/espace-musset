import { EventType } from "@/types/event-types";

type ColorScheme = {
  borderColor: string;
  backgroundColor: string;
  textColor: string;
};

export const getEventColor = (eventType: EventType): ColorScheme => {
  const colorMap: Record<EventType, ColorScheme> = {
    "Café philo socratique": {
      borderColor: "#ec4899",
      backgroundColor: "#fdf2f8",
      textColor: "#831843",
    },
    "Atelier philo": {
      borderColor: "#3b82f6",
      backgroundColor: "#eff6ff",
      textColor: "#1e3a8a",
    },
    Conférence: {
      borderColor: "#a855f7",
      backgroundColor: "#faf5ff",
      textColor: "#5b21b6",
    },
    "Rencontre philo": {
      borderColor: "#22c55e",
      backgroundColor: "#f0fdf4",
      textColor: "#14532d",
    },
    Volontariat: {
      borderColor: "#f97316",
      backgroundColor: "#fff7ed",
      textColor: "#7c2d12",
    },
    "Ciné philo": {
      borderColor: "#ef4444",
      backgroundColor: "#fef2f2",
      textColor: "#7f1d1d",
    },
    "Cours de philosophie": {
      borderColor: "#6366f1",
      backgroundColor: "#eef2ff",
      textColor: "#312e81",
    },
    Yoga: {
      borderColor: "#14b8a6",
      backgroundColor: "#f0fdfa",
      textColor: "#134e4a",
    },
    Théâtre: {
      borderColor: "#f59e0b",
      backgroundColor: "#fffbeb",
      textColor: "#78350f",
    },
    "Théâtre d'improvisation": {
      borderColor: "#84cc16",
      backgroundColor: "#f7fee7",
      textColor: "#365314",
    },
    Chant: {
      borderColor: "#06b6d4",
      backgroundColor: "#ecfeff",
      textColor: "#164e63",
    },
    Spectacle: {
      borderColor: "#8b5cf6",
      backgroundColor: "#f5f3ff",
      textColor: "#4c1d95",
    },
    "Portes ouvertes": {
      borderColor: "#0ea5e9",
      backgroundColor: "#f0f9ff",
      textColor: "#0c4a6e",
    },
    "Clown Socratique": {
      borderColor: "#f43f5e",
      backgroundColor: "#fff1f2",
      textColor: "#881337",
    },
    "Atelier Cuisine": {
      borderColor: "#10b981",
      backgroundColor: "#ecfdf5",
      textColor: "#064e3b",
    },
    "Crêp'Art": {
      borderColor: "#d97706",
      backgroundColor: "#fffbeb",
      textColor: "#78350f",
    },
    Méditation: {
      borderColor: "#10b981",
      backgroundColor: "#ecfdf5",
      textColor: "#064e3b",
    },
    "Mercredi Montessori": {
      borderColor: "#eab308",
      backgroundColor: "#fefce8",
      textColor: "#713f12",
    },
    "Soirée Jeux": {
      borderColor: "#FF6F61",
      backgroundColor: "#ffe8e6ff",
      textColor: "#FF6F61",
    },
    "Yoga du rire": {
      borderColor: "#f59e0b",
      backgroundColor: "#fffbeb",
      textColor: "#78350f",
    },
    "Ecriture spontanée": {
      borderColor: "#ec4899",
      backgroundColor: "#fdf2f8",
      textColor: "#831843",
    },
    "Cours de piano": {
      borderColor: "#ec4899",
      backgroundColor: "#fdf2f8",
      textColor: "#831843",
    },
    Maraude: {
      borderColor: "#385399",
      backgroundColor: "#dfe8ffff",
      textColor: "#23408e",
    },
    "Qi Gong": {
      borderColor: "#fb2c36",
      backgroundColor: "#ffffffff",
      textColor: "#fb2c36",
    },
    "Qi Gong Énergétique": {
      borderColor: "#7c3aed",
      backgroundColor: "#f5f3ff",
      textColor: "#4c1d95",
    },
    "Atelier Vocal": {
      borderColor: "#f59e0b",
      backgroundColor: "#fffbeb",
      textColor: "#78350f",
    },
    "Sport et philo": {
      borderColor: "#0891b2",
      backgroundColor: "#ecfeff",
      textColor: "#164e63",
    },
    "Exploration Vocale": {
      borderColor: "#f59e0b",
      backgroundColor: "#fffbeb",
      textColor: "#78350f",
    },
    Psychophonie: {
      borderColor: "#06b6d4",
      backgroundColor: "#ecfeff",
      textColor: "#164e63",
    },
    Vacances: {
      borderColor: "#94a3b8",
      backgroundColor: "#f1f5f9",
      textColor: "#334155",
    },
  };

  return (
    colorMap[eventType] || {
      borderColor: "#6b7280",
      backgroundColor: "#f9fafb",
      textColor: "#1f2937",
    }
  );
};
