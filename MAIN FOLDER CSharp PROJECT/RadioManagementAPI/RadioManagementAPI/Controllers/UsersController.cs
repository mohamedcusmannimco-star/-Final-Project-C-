using RadioManagementAPI.Data;
using RadioManagementAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace RadioManagementAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        UserData userData = new UserData();

        // GET ALL USERS
        [HttpGet]
        public IActionResult GetAllUsers()
        {
            return Ok(userData.GetAllUsers());
        }

        // GET USER BY ID
        [HttpGet("{id}")]
        public IActionResult GetUserById(int id)
        {
            var user = userData.GetUserById(id);

            if (user == null)
            {
                return NotFound("User Not Found");
            }

            return Ok(user);
        }

        // INSERT USER
        [HttpPost]
        public IActionResult InsertUser(User user)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            bool result =
                userData.InsertUser(user);

            if (result)
            {
                return Ok("User Added Successfully");
            }

            return BadRequest();
        }

        // UPDATE USER
        [HttpPut]
        public IActionResult UpdateUser(User user)
        {
            bool result =
                userData.UpdateUser(user);

            if (result)
            {
                return Ok("User Updated Successfully");
            }

            return BadRequest();
        }

        // DELETE USER
        [HttpDelete("{id}")]
        public IActionResult DeleteUser(int id)
        {
            bool result =
                userData.DeleteUser(id);

            if (result)
            {
                return Ok("User Deleted Successfully");
            }

            return BadRequest();
        }

        // SEARCH USER
        [HttpGet("Search/{fullname}")]
        public IActionResult SearchUser(string fullname)
        {
            return Ok(
                userData.SearchUser(fullname)
            );
        }
    }
}