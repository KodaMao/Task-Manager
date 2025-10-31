using task_manager_api.Models.DTOs.Users.Requests;
using task_manager_api.Models.DTOs.Users.Responses;

namespace task_manager_api.Services
{
    public interface IUserService
    {
        Task<UserResponseDto> RegisterAsync(RegisterUserDto registerDto);
    }
}
