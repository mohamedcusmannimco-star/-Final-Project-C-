using RadioManagementAPI.Data;
using RadioManagementAPI.Models;
using Microsoft.AspNetCore.Mvc;

namespace RadioManagementAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProgramsController : ControllerBase
    {
        ProgramData programData =
            new ProgramData();

        // GET ALL PROGRAMS

        [HttpGet]
        public IActionResult GetAllPrograms()
        {
            return Ok(
                programData.GetAllPrograms());
        }

        // GET PROGRAM BY ID

        [HttpGet("{id}")]
        public IActionResult GetProgramById(int id)
        {
            var program =
                programData.GetProgramById(id);

            if (program == null)
            {
                return NotFound(
                    "Program Not Found");
            }

            return Ok(program);
        }

        // INSERT PROGRAM

        [HttpPost]
        public IActionResult InsertProgram(
            ProgramModel program)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            bool result =
                programData.InsertProgram(program);

            if (result)
            {
                return Ok(
                    "Program Added Successfully");
            }

            return BadRequest();
        }

        // UPDATE PROGRAM

        [HttpPut]
        public IActionResult UpdateProgram(
            ProgramModel program)
        {
            bool result =
                programData.UpdateProgram(program);

            if (result)
            {
                return Ok(
                    "Program Updated Successfully");
            }

            return BadRequest();
        }

        // DELETE PROGRAM

        [HttpDelete("{id}")]
        public IActionResult DeleteProgram(int id)
        {
            bool result =
                programData.DeleteProgram(id);

            if (result)
            {
                return Ok(
                    "Program Deleted Successfully");
            }

            return BadRequest();
        }

        // SEARCH PROGRAM

        [HttpGet("Search/{name}")]
        public IActionResult SearchProgram(
            string name)
        {
            return Ok(
                programData.SearchProgram(name));
        }
    }
}