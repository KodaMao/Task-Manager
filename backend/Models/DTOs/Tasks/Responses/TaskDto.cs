using task_manager_api.Models.Entities;

namespace task_manager_api.Models.DTOs.Tasks.Responses
{
    public class TaskDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public bool IsDone { get; set; }
        public DateTime? DueDate { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        public PriorityLevel Priority { get; set; }
        public int UserId { get; set; }
    }
}
