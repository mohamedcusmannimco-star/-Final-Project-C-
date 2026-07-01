using System.ComponentModel.DataAnnotations;

namespace RadioManagementAPI.Models
{
    public class User
    {
        public int UserId { get; set; }

        [Required(ErrorMessage = "Full Name is Required")]
        public string FullName { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email is Required")]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Password is Required")]
        public string Password { get; set; } = string.Empty;

        [Required(ErrorMessage = "Role is Required")]
        public string Role { get; set; } = string.Empty;
    }
}