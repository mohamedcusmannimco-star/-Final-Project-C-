-- DATA CREATION

Create database RadioManagementDB 

Use RadioManagementDB

go

                      -- TABLES CRIATION


					  -- Users Table
CREATE TABLE Users
(
    UserId INT PRIMARY KEY IDENTITY(1,1),
    FullName VARCHAR(100) NOT NULL,
    Email VARCHAR(100) UNIQUE,
    Password VARCHAR(100) NOT NULL,
    Role VARCHAR(50) NOT NULL
);


                     -- Programs Table
CREATE TABLE Programs
(
    ProgramId INT PRIMARY KEY IDENTITY(1,1),
    ProgramName VARCHAR(100) NOT NULL,
    Description VARCHAR(200),
    StartTime TIME,
    EndTime TIME
);


                                  -- Broadcasts Table
CREATE TABLE Broadcasts
(
    BroadcastId INT PRIMARY KEY IDENTITY(1,1),
    ProgramId INT NOT NULL,
    UserId INT NOT NULL,
    BroadcastDate DATE,
    
    FOREIGN KEY (ProgramId) REFERENCES Programs(ProgramId),
    FOREIGN KEY (UserId) REFERENCES Users(UserId)
);



								-- DATA INSERTION--


-- Insert into table Users
INSERT INTO Users(FullName, Email, Password, Role)
VALUES
('Ahmed Ali','ahmed@gmail.com','123','Admin'),
('Fatima Hassan','fatima@gmail.com','123','Presenter');


-- Insert into table Programs
INSERT INTO Programs(ProgramName, Description, StartTime, EndTime)
VALUES
('Morning Show','Daily Morning Program','08:00','10:00'),
('News Hour','Latest News Updates','12:00','13:00');


-- Insert into table Broadcasts
INSERT INTO Broadcasts(ProgramId, UserId, BroadcastDate)
VALUES
(1,1,'2025-06-17'),
(2,2,'2025-06-18');



                        -- Selection All Tables

select * From Users
select * From Programs
select * From Broadcasts