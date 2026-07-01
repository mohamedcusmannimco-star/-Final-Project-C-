
using RadioManagementAPI.Models;
using Microsoft.Data.SqlClient;

namespace RadioManagementAPI.Data
{
    public class ProgramData
    {
        // DATABASE CONNECTION
        String connection = @"Data Source = DESKTOP-BD92TNH\MSSQLSERVER02; Initial Catalog = RadioManagementDB; 
  Integrated Security = true; trustservercertificate =true";

        // ============================================
        // GET ALL PROGRAMS
        // ============================================

        public List<ProgramModel> GetAllPrograms()
        {
            List<ProgramModel> programs = new List<ProgramModel>();

            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query = "SELECT * FROM Programs";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                conn.Open();

                SqlDataReader reader =
                    cmd.ExecuteReader();

                while (reader.Read())
                {
                    programs.Add(new ProgramModel
                    {
                        ProgramId =
                        Convert.ToInt32(reader["ProgramId"]),

                        ProgramName =
                        reader["ProgramName"].ToString() ?? "",

                        Description =
                        reader["Description"].ToString() ?? "",

                        StartTime =
                        (TimeSpan)reader["StartTime"],

                        EndTime =
                        (TimeSpan)reader["EndTime"]
                    });
                }
            }

            return programs;
        }

        // ============================================
        // GET PROGRAM BY ID
        // ============================================

        public ProgramModel? GetProgramById(int id)
        {
            ProgramModel? program = null;

            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"SELECT * FROM Programs
                  WHERE ProgramId=@ProgramId";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@ProgramId", id);

                conn.Open();

                SqlDataReader reader =
                    cmd.ExecuteReader();

                if (reader.Read())
                {
                    program = new ProgramModel
                    {
                        ProgramId =
                        Convert.ToInt32(reader["ProgramId"]),

                        ProgramName =
                        reader["ProgramName"].ToString() ?? "",

                        Description =
                        reader["Description"].ToString() ?? "",

                        StartTime =
                        (TimeSpan)reader["StartTime"],

                        EndTime =
                        (TimeSpan)reader["EndTime"]
                    };
                }
            }

            return program;
        }

        // ============================================
        // INSERT PROGRAM
        // ============================================

        public bool InsertProgram(ProgramModel program)
        {
            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"INSERT INTO Programs
                (
                    ProgramName,
                    Description,
                    StartTime,
                    EndTime
                )
                VALUES
                (
                    @ProgramName,
                    @Description,
                    @StartTime,
                    @EndTime
                )";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@ProgramName",
                    program.ProgramName);

                cmd.Parameters.AddWithValue(
                    "@Description",
                    program.Description);

                cmd.Parameters.AddWithValue(
                    "@StartTime",
                    program.StartTime);

                cmd.Parameters.AddWithValue(
                    "@EndTime",
                    program.EndTime);

                conn.Open();

                int rows =
                    cmd.ExecuteNonQuery();

                return rows > 0;
            }
        }

        // ============================================
        // UPDATE PROGRAM
        // ============================================

        public bool UpdateProgram(ProgramModel program)
        {
            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"UPDATE Programs
                  SET ProgramName=@ProgramName,
                      Description=@Description,
                      StartTime=@StartTime,
                      EndTime=@EndTime
                  WHERE ProgramId=@ProgramId";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@ProgramId",
                    program.ProgramId);

                cmd.Parameters.AddWithValue(
                    "@ProgramName",
                    program.ProgramName);

                cmd.Parameters.AddWithValue(
                    "@Description",
                    program.Description);

                cmd.Parameters.AddWithValue(
                    "@StartTime",
                    program.StartTime);

                cmd.Parameters.AddWithValue(
                    "@EndTime",
                    program.EndTime);

                conn.Open();

                int rows =
                    cmd.ExecuteNonQuery();

                return rows > 0;
            }
        }

        // ============================================
        // DELETE PROGRAM
        // ============================================

        public bool DeleteProgram(int id)
        {
            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"DELETE FROM Programs
                  WHERE ProgramId=@ProgramId";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@ProgramId", id);

                conn.Open();

                int rows =
                    cmd.ExecuteNonQuery();

                return rows > 0;
            }
        }

        // ============================================
        // SEARCH PROGRAM
        // Search By Program Name
        // ============================================

        public List<ProgramModel> SearchProgram(string name)
        {
            List<ProgramModel> programs =
                new List<ProgramModel>();

            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"SELECT * FROM Programs
                  WHERE ProgramName LIKE @ProgramName";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@ProgramName",
                    "%" + name + "%");

                conn.Open();

                SqlDataReader reader =
                    cmd.ExecuteReader();

                while (reader.Read())
                {
                    programs.Add(new ProgramModel
                    {
                        ProgramId =
                        Convert.ToInt32(reader["ProgramId"]),

                        ProgramName =
                        reader["ProgramName"].ToString() ?? "",

                        Description =
                        reader["Description"].ToString() ?? "",

                        StartTime =
                        (TimeSpan)reader["StartTime"],

                        EndTime =
                        (TimeSpan)reader["EndTime"]
                    });
                }
            }

            return programs;
        }
    }
}