using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using task_manager_api.Models.DTOs.API.Responses;
using task_manager_api.Models.DTOs.Auth.Responses;
using task_manager_api.Models.DTOs.Users.Requests;
using task_manager_api.Services;

namespace task_manager_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        private readonly ILogger<AuthController> _logger;

        public AuthController(IAuthService authService, ILogger<AuthController> logger)
        {
            _authService = authService;
            _logger = logger;
        }

        [HttpPost("login")]
        public async Task<ActionResult<ApiResponse<AuthResponseDto>>> Login(LoginUserDto loginDto)
        {
            try
            {
                _logger.LogInformation("Login attempt for user {Email}", loginDto.Email);

                var authResult = await _authService.LoginAsync(loginDto);

                if (authResult == null)
                {
                    return Unauthorized(new ApiResponse<AuthResponseDto>
                    {
                        Success = false,
                        Message = "Invalid email or password"
                    });
                }

                _logger.LogInformation("User {Email} logged in successfully", loginDto.Email);

                return Ok(new ApiResponse<AuthResponseDto>
                {
                    Success = true,
                    Message = "Login successful",
                    Data = authResult
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error during login for user {Email}", loginDto.Email);
                return StatusCode(500, new ApiResponse<AuthResponseDto>
                {
                    Success = false,
                    Message = "An error occurred during login"
                });
            }
        }
    }
}
