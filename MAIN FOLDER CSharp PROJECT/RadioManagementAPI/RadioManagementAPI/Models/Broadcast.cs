using System.ComponentModel.DataAnnotations;

namespace RadioManagementAPI.Models
{
    public class Broadcast
    {
        public int BroadcastId { get; set; }

        [Required(ErrorMessage = "Program Id is Required")]
        public int ProgramId { get; set; }

        [Required(ErrorMessage = "User Id is Required")]
        public int UserId { get; set; }

        [Required(ErrorMessage = "Broadcast Date is Required")]
        public DateTime BroadcastDate { get; set; }
    }
}