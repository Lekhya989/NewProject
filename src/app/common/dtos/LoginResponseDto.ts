export interface LoginResponseDto {
  accessToken: string;
  refreshToken: string;
  userType: string;
  userId: number;
  email: string;
}
