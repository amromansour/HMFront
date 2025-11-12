export interface UsersResponse {
    id: string;
    userName: string;
    email: string;
    fullName: string;
    roles: string[];
    profileImageUrl: string;
    password?: string;
    role?: string;
}