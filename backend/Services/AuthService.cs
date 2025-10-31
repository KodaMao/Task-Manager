using task_manager_api.Models.DTOs.Auth.Responses;
using task_manager_api.Models.DTOs.Users.Requests;
using task_manager_api.Models.DTOs.Users.Responses;
using task_manager_api.Utilities;
using TaskManager.Data;

namespace task_manager_api.Services
{
    public class AuthService : IAuthService
    {
        private readonly IUserService _userService;
        private readonly IPasswordHasher _passwordHasher;
        private readonly ITokenGenerator _tokenGenerator;
        private readonly ApplicationDbContext _context;
        private readonly ILogger<AuthService> _logger;

        public AuthService(
            IUserService userService,
            IPasswordHasher passwordHasher,
            ITokenGenerator tokenGenerator,
            ApplicationDbContext context,
            ILogger<AuthService> logger)
        {
            _userService = userService;
            _passwordHasher = passwordHasher;
            _tokenGenerator = tokenGenerator;
            _context = context;
            _logger = logger;
        }

        public async Task<AuthResponseDto?> LoginAsync(LoginUserDto loginDto)
        {
            try
            {
                // Find user by email
                var user = await _userService.GetUserByEmailAsync(loginDto.Email);
                if (user == null)
                {
                    _logger.LogWarning("Login failed: User not found with email {Email}", loginDto.Email);
                    return null;
                }


                // Verify password
                if (!_passwordHasher.VerifyPassword(loginDto.Password, user.PasswordHash))
                {
                    _logger.LogWarning("Login failed: Invalid password for user {Email}", loginDto.Email);
                    return null;
                }

                // Generate tokens
                var token = _tokenGenerator.GenerateToken(user);
                var refreshToken = _tokenGenerator.GenerateRefreshToken();


                _logger.LogInformation("User {Email} logged in successfully", user.Email);

                return new AuthResponseDto
                {
                    User = new UserResponseDto
                    {
                        Id = user.Id,
                        Email = user.Email,
                        Username = user.Username
                    },
                    Token = token,
                    RefreshToken = refreshToken,
                    ExpiresAt = DateTime.UtcNow.AddMinutes(60) // Match your JWT settings
                };
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error during login for user {Email}", loginDto.Email);
                throw;
            }
        }


    }
}
