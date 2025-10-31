using task_manager_api.Models.DTOs.Auth.Responses;
using task_manager_api.Models.DTOs.Users.Requests;

namespace task_manager_api.Services
{
    public interface IAuthService
    {
        Task<AuthResponseDto?> LoginAsync(LoginUserDto loginDto);
    }
}
