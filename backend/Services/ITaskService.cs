using task_manager_api.Models.DTOs.Tasks.Requests;
using task_manager_api.Models.Entities;

namespace task_manager_api.Services
{
    public interface ITaskService
    {
        Task<TaskItem> CreateTaskAsync(CreateTaskDto createTaskDto);
        Task<List<TaskItem>> GetTasksByUserAsync(int userId);
        Task<bool> DeleteTaskAsync(int id);
    }
}
