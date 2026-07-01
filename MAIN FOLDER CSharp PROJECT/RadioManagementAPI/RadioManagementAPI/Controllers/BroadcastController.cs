using RadioManagementAPI.Data;
using RadioManagementAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace RadioManagementAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BroadcastsController : ControllerBase
    {
        BroadcastData broadcastData =
            new BroadcastData();

        // GET ALL BROADCASTS

        [HttpGet]
        public IActionResult GetAllBroadcasts()
        {
            return Ok(
                broadcastData.GetAllBroadcasts());
        }

        // GET BROADCAST BY ID

        [HttpGet("{id}")]
        public IActionResult GetBroadcastById(int id)
        {
            var broadcast =
                broadcastData.GetBroadcastById(id);

            if (broadcast == null)
            {
                return NotFound(
                    "Broadcast Not Found");
            }

            return Ok(broadcast);
        }

        // INSERT BROADCAST

        [HttpPost]
        public IActionResult InsertBroadcast(
            Broadcast broadcast)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            bool result =
                broadcastData.InsertBroadcast(
                    broadcast);

            if (result)
            {
                return Ok(
                    "Broadcast Added Successfully");
            }

            return BadRequest();
        }

        // UPDATE BROADCAST

        [HttpPut]
        public IActionResult UpdateBroadcast(
            Broadcast broadcast)
        {
            bool result =
                broadcastData.UpdateBroadcast(
                    broadcast);

            if (result)
            {
                return Ok(
                    "Broadcast Updated Successfully");
            }

            return BadRequest();
        }

        // DELETE BROADCAST

        [HttpDelete("{id}")]
        public IActionResult DeleteBroadcast(
            int id)
        {
            bool result =
                broadcastData.DeleteBroadcast(id);

            if (result)
            {
                return Ok(
                    "Broadcast Deleted Successfully");
            }

            return BadRequest();
        }

        // SEARCH BROADCAST

        [HttpGet("Search/{date}")]
        public IActionResult SearchBroadcast(
            string date)
        {
            return Ok(
                broadcastData.SearchBroadcast(date));
        }
    }
} 