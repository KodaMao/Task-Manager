using task_manager_api.Models.DTOs.Auth.Responses;
using task_manager_api.Models.DTOs.Users.Requests;
using task_manager_api.Models.DTOs.Users.Responses;
using task_manager_api.Models.Entities;

namespace task_manager_api.Services
{
    public interface IUserService
    {
        Task<AuthResponseDto> RegisterAsync(RegisterUserDto registerDto);
        Task<User?> GetUserByEmailAsync(string email);
    }
}
