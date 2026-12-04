## Team Motto

**Team motto: TBD**

# Student Records Manager

## 1. Project Title

**Student Records Manager**

## 2. Team Members and Their Roles

**Member 1: ODVINA, ANGIE T. – Team Leader / Repository Maintainer**
- Manages the GitHub repository.
- Reviews pull requests and maintains project documentation.

**Member 2: OLALIA, ROBE CHOLO G. – Create Feature Developer**
- Develops the feature for adding student records.

**Member 3: REGIO, SHEENA MAE – Read Feature Developer**
- Develops the feature for viewing student records.

**Member 4: OLANGO, YESHABELLE M. – Update Feature Developer**
- Develops the feature for editing student records.

**Member 5: OLANGO, YESHABELLE M. – Delete Feature Developer**
- Develops the feature for deleting student records.

## 3. Docker Setup Instructions

1. Install and open Docker Desktop.
2. Open the project folder in Visual Studio Code.
3. Open the terminal in VS Code.
4. Run the following command to build and start the Docker containers:
   ```bash
   docker compose up -d --build
   ```
5. Check if the containers are running:
   ```bash
   docker ps
   ```
6. Make sure the web server, MySQL, and phpMyAdmin containers are running.

## 4. Database Import Instructions

1. Open your browser and visit `http://localhost:8081/`.
2. Open phpMyAdmin.
3. Click the **Import** tab.
4. Click **Choose File**.
5. Select `database/database.sql` from the project folder.
6. Scroll down and click **Import** or **Go**.
7. Wait for the import to finish.
8. Check if the `student_records` database and `students` table have been created.
9. To load the sample records, import `database/seed.sql` using the same steps.

Docker runs `seed.sql` automatically only when it initializes a new MySQL data volume. If the volume already existed, import `seed.sql` through phpMyAdmin to add the sample records.

## 5. How to Run the Application

1. Make sure Docker Desktop is running.
2. Open the project folder in Visual Studio Code.
3. Start the containers if they are not running:
   ```bash
   docker compose up -d
   ```
4. Open your browser.
5. Visit `http://localhost:8080/`.
6. The Student Records Manager should now appear.
7. You can use the application to add, view, update, and delete student records.s