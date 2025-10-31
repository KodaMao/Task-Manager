using task_manager_api.Models.DTOs.Users.Responses;

namespace task_manager_api.Models.DTOs.Auth.Responses
{
    public class AuthResponseDto
    {
        public UserResponseDto User { get; set; } = null!;
        public string Token { get; set; } = string.Empty;
        public string RefreshToken { get; set; } = string.Empty;
        public DateTime ExpiresAt { get; set; }
    }
}
