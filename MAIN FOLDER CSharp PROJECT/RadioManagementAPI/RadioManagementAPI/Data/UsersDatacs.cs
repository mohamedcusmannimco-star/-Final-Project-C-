using RadioManagementAPI.Models;
using Microsoft.Data.SqlClient;

namespace RadioManagementAPI.Data
{
    public class UserData
    {
        // ============================================
        // DATABASE CONNECTION STRING
        // ============================================

        String connection = @"Data Source = DESKTOP-BD92TNH\MSSQLSERVER02; Initial Catalog = RadioManagementDB; 
  Integrated Security = true; trustservercertificate =true";


        // ============================================
        // GET ALL USERS
        // Purpose: Retrieve all users
        // ============================================

        public List<User> GetAllUsers()
        {
            List<User> users = new List<User>();

            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query = "SELECT * FROM Users";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                conn.Open();

                SqlDataReader reader =
                    cmd.ExecuteReader();

                while (reader.Read())
                {
                    User user = new User();

                    user.UserId =
                        Convert.ToInt32(reader["UserId"]);

                    user.FullName =
                        reader["FullName"].ToString() ?? "";

                    user.Email =
                        reader["Email"].ToString() ?? "";

                    user.Password =
                        reader["Password"].ToString() ?? "";

                    user.Role =
                        reader["Role"].ToString() ?? "";

                    users.Add(user);
                }
            }

            return users;
        }


        // ============================================
        // GET USER BY ID
        // ============================================

        public User? GetUserById(int id)
        {
            User? user = null;

            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                "SELECT * FROM Users WHERE UserId=@UserId";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue("@UserId", id);

                conn.Open();

                SqlDataReader reader =
                    cmd.ExecuteReader();

                if (reader.Read())
                {
                    user = new User
                    {
                        UserId =
                        Convert.ToInt32(reader["UserId"]),

                        FullName =
                        reader["FullName"].ToString() ?? "",

                        Email =
                        reader["Email"].ToString() ?? "",

                        Password =
                        reader["Password"].ToString() ?? "",

                        Role =
                        reader["Role"].ToString() ?? ""
                    };
                }
            }

            return user;
        }


        // ============================================
        // INSERT USER
        // ============================================

        public bool InsertUser(User user)
        {
            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"INSERT INTO Users
                (
                    FullName,
                    Email,
                    Password,
                    Role
                )
                VALUES
                (
                    @FullName,
                    @Email,
                    @Password,
                    @Role
                )";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@FullName",
                    user.FullName);

                cmd.Parameters.AddWithValue(
                    "@Email",
                    user.Email);

                cmd.Parameters.AddWithValue(
                    "@Password",
                    user.Password);

                cmd.Parameters.AddWithValue(
                    "@Role",
                    user.Role);

                conn.Open();

                int rows =
                    cmd.ExecuteNonQuery();

                return rows > 0;
            }
        }


        // ============================================
        // UPDATE USER
        // ============================================

        public bool UpdateUser(User user)
        {
            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"UPDATE Users
                  SET FullName=@FullName,
                      Email=@Email,
                      Password=@Password,
                      Role=@Role
                  WHERE UserId=@UserId";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@UserId",
                    user.UserId);

                cmd.Parameters.AddWithValue(
                    "@FullName",
                    user.FullName);

                cmd.Parameters.AddWithValue(
                    "@Email",
                    user.Email);

                cmd.Parameters.AddWithValue(
                    "@Password",
                    user.Password);

                cmd.Parameters.AddWithValue(
                    "@Role",
                    user.Role);

                conn.Open();

                int rows =
                    cmd.ExecuteNonQuery();

                return rows > 0;
            }
        }


        // ============================================
        // DELETE USER
        // ============================================

        public bool DeleteUser(int id)
        {
            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                "DELETE FROM Users WHERE UserId=@UserId";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@UserId",
                    id);

                conn.Open();

                int rows =
                    cmd.ExecuteNonQuery();

                return rows > 0;
            }
        }


        // ============================================
        // SEARCH USER
        // Search By Full Name
        // ============================================

        public List<User> SearchUser(string fullname)
        {
            List<User> users = new List<User>();

            using (SqlConnection conn =
                new SqlConnection(connection))
            {
                string query =
                @"SELECT * FROM Users
                  WHERE FullName LIKE @FullName";

                SqlCommand cmd =
                    new SqlCommand(query, conn);

                cmd.Parameters.AddWithValue(
                    "@FullName",
                    "%" + fullname + "%");

                conn.Open();

                SqlDataReader reader =
                    cmd.ExecuteReader();

                while (reader.Read())
                {
                    users.Add(new User
                    {
                        UserId =
                        Convert.ToInt32(reader["UserId"]),

                        FullName =
                        reader["FullName"].ToString() ?? "",

                        Email =
                        reader["Email"].ToString() ?? "",

                        Password =
                        reader["Password"].ToString() ?? "",

                        Role =
                        reader["Role"].ToString() ?? ""
                    });
                }
            }

            return users;
        }
    }
}