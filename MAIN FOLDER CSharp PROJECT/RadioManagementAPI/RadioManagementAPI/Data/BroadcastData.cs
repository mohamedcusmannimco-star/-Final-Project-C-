using RadioManagementAPI.Models;
using Microsoft.Data.SqlClient;

namespace RadioManagementAPI.Data
{
    public class BroadcastData
    {
        // ============================================
        // DATABASE CONNECTION STRING
        // ============================================

        String connection = @"Data Source = DESKTOP-BD92TNH\MSSQLSERVER02; Initial Catalog = RadioManagementDB; 
  Integrated Security = true; trustservercertificate =true";

        // ============================================
        // GET ALL BROADCASTS
        // ============================================

        public List<Broadcast> GetAllBroadcasts()
        {
            List<Broadcast> broadcasts =
                new List<Broadcast>();

            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                "SELECT * FROM Broadcasts";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                conn.Open();

                SqlDataReader reader =
                    cmd.ExecuteReader();

                while (reader.Read())
                {
                    broadcasts.Add(new Broadcast
                    {
                        BroadcastId =
                        Convert.ToInt32(reader["BroadcastId"]),

                        ProgramId =
                        Convert.ToInt32(reader["ProgramId"]),

                        UserId =
                        Convert.ToInt32(reader["UserId"]),

                        BroadcastDate =
                        Convert.ToDateTime(reader["BroadcastDate"])
                    });
                }
            }

            return broadcasts;
        }

        // ============================================
        // GET BROADCAST BY ID
        // ============================================

        public Broadcast? GetBroadcastById(int id)
        {
            Broadcast? broadcast = null;

            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"SELECT * FROM Broadcasts
                  WHERE BroadcastId=@BroadcastId";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@BroadcastId", id);

                conn.Open();

                SqlDataReader reader =
                    cmd.ExecuteReader();

                if (reader.Read())
                {
                    broadcast = new Broadcast
                    {
                        BroadcastId =
                        Convert.ToInt32(reader["BroadcastId"]),

                        ProgramId =
                        Convert.ToInt32(reader["ProgramId"]),

                        UserId =
                        Convert.ToInt32(reader["UserId"]),

                        BroadcastDate =
                        Convert.ToDateTime(reader["BroadcastDate"])
                    };
                }
            }

            return broadcast;
        }

        // ============================================
        // INSERT BROADCAST
        // ============================================

        public bool InsertBroadcast(Broadcast broadcast)
        {
            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"INSERT INTO Broadcasts
                (
                    ProgramId,
                    UserId,
                    BroadcastDate
                )
                VALUES
                (
                    @ProgramId,
                    @UserId,
                    @BroadcastDate
                )";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@ProgramId",
                    broadcast.ProgramId);

                cmd.Parameters.AddWithValue(
                    "@UserId",
                    broadcast.UserId);

                cmd.Parameters.AddWithValue(
                    "@BroadcastDate",
                    broadcast.BroadcastDate);

                conn.Open();

                int rows =
                    cmd.ExecuteNonQuery();

                return rows > 0;
            }
        }

        // ============================================
        // UPDATE BROADCAST
        // ============================================

        public bool UpdateBroadcast(Broadcast broadcast)
        {
            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"UPDATE Broadcasts
                  SET ProgramId=@ProgramId,
                      UserId=@UserId,
                      BroadcastDate=@BroadcastDate
                  WHERE BroadcastId=@BroadcastId";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@BroadcastId",
                    broadcast.BroadcastId);

                cmd.Parameters.AddWithValue(
                    "@ProgramId",
                    broadcast.ProgramId);

                cmd.Parameters.AddWithValue(
                    "@UserId",
                    broadcast.UserId);

                cmd.Parameters.AddWithValue(
                    "@BroadcastDate",
                    broadcast.BroadcastDate);

                conn.Open();

                int rows =
                    cmd.ExecuteNonQuery();

                return rows > 0;
            }
        }

        // ============================================
        // DELETE BROADCAST
        // ============================================

        public bool DeleteBroadcast(int id)
        {
            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"DELETE FROM Broadcasts
                  WHERE BroadcastId=@BroadcastId";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@BroadcastId", id);

                conn.Open();

                int rows =
                    cmd.ExecuteNonQuery();

                return rows > 0;
            }
        }

        // ============================================
        // SEARCH BROADCAST
        // Search By Date
        // ============================================

        public List<Broadcast> SearchBroadcast(string date)
        {
            List<Broadcast> broadcasts =
                new List<Broadcast>();

            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"SELECT * FROM Broadcasts
                  WHERE CONVERT(VARCHAR,
                  BroadcastDate,120)
                  LIKE @BroadcastDate";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@BroadcastDate",
                    "%" + date + "%");

                conn.Open();

                SqlDataReader reader =
                    cmd.ExecuteReader();

                while (reader.Read())
                {
                    broadcasts.Add(new Broadcast
                    {
                        BroadcastId =
                        Convert.ToInt32(reader["BroadcastId"]),

                        ProgramId =
                        Convert.ToInt32(reader["ProgramId"]),

                        UserId =
                        Convert.ToInt32(reader["UserId"]),

                        BroadcastDate =
                        Convert.ToDateTime(reader["BroadcastDate"])
                    });
                }
            }

            return broadcasts;
        }
    }
}