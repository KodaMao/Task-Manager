using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using task_manager_api.Models.DTOs.API.Responses;
using task_manager_api.Models.DTOs.Auth.Responses;
using task_manager_api.Models.DTOs.Users.Requests;
using task_manager_api.Models.DTOs.Users.Responses;
using task_manager_api.Services;

namespace task_manager_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;

        public UsersController(IUserService userService)
        {
            _userService = userService;
        }

        [HttpPost("register")]
        public async Task<ActionResult<UserResponseDto>> Register(RegisterUserDto registerDto)
        {
            try
            {
                var userResponse = await _userService.RegisterAsync(registerDto);
                return Ok(new ApiResponse<AuthResponseDto>
                {
                    Success = true,
                    Message = "Login successful",
                    Data = userResponse
                });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

    }
}
