export type VerificationStatus = "NONE" | "PENDING" | "APPROVED" | "REJECTED";

export type SpecialistListItem = {
    id: string;
    displayName: string | null;
    contact: string | null;
    specialistType: "INDIVIDUAL" | "COMPANY";
    coefficient: number;
    completedOrders: number;
    isAvailable: boolean;
    isBanned: boolean;
    verificationStatus: VerificationStatus;
    user: { email: string };
    skills: { level: number; skill: { slug: string; name: string } }[];
};

export type SpecialistsQuery = {
    page?: number;
    limit?: number;
    search?: string;
    assignable?: boolean;
};
