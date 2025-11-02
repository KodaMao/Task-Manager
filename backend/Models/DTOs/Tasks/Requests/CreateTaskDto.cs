using System.ComponentModel.DataAnnotations;

namespace task_manager_api.Models.DTOs.Tasks.Requests
{
    public class CreateTaskDto
    {
        [Required]
        [StringLength(200)]
        public string Title { get; set; } = string.Empty;
        public DateTime? DueDate { get; set; }
        public int UserId { get; set; }
        public PriorityLevel PriorityLevel { get; set; } = PriorityLevel.Medium;
        public bool IsDone { get; set; } = false;
    }
    public enum PriorityLevel
    {
        Low = 1,
        Medium = 2,
        High = 3,
        Critical = 4
    }
}
