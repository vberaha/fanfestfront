import java.sql.*;

public class ConnectionFactory {
    public static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/bdfantasias",
            "usuario",
            "senha"
        );
    }
}
