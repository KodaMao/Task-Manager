using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace task_manager_api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class WelcomeController : ControllerBase
    {
        [HttpGet]
        public ActionResult<string> PrivateRoute()
        {
            var username = User.FindFirst(ClaimTypes.Name)?.Value;
            return $"Welcome {username}!";
        }
    }
}
