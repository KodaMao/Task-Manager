using System.Security.Claims;
using task_manager_api.Models.Entities;

namespace task_manager_api.Utilities
{
    public interface ITokenGenerator
    {
        string GenerateToken(User user);
        string GenerateRefreshToken();
        ClaimsPrincipal? GetPrincipalFromExpiredToken(string token);
    }
}
