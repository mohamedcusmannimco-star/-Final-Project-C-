using System.ComponentModel.DataAnnotations;

namespace RadioManagementAPI.Models
{
    public class ProgramModel
    {
        public int ProgramId { get; set; }

        [Required(ErrorMessage = "Program Name is Required")]
        public string ProgramName { get; set; } = string.Empty;

        [Required(ErrorMessage = "Description is Required")]
        public string Description { get; set; } = string.Empty;

        [Required(ErrorMessage = "Start Time is Required")]
        public TimeSpan StartTime { get; set; }

        [Required(ErrorMessage = "End Time is Required")]
        public TimeSpan EndTime { get; set; }
    }
}