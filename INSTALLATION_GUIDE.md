# 📦 Installation Guide for Windows

## Option 1: Install Maven using Chocolatey (Recommended)

### Step 1: Install Chocolatey (Run as Administrator)

1. **Right-click** on PowerShell or Command Prompt
2. Select **"Run as Administrator"**
3. Run this command:

```powershell
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
```

4. Close and reopen your terminal

### Step 2: Install Maven

```powershell
choco install maven -y
```

### Step 3: Verify Installation

```powershell
mvn -version
```

---

## Option 2: Manual Maven Installation

### Step 1: Download Maven

1. Go to https://maven.apache.org/download.cgi
2. Download **Binary zip archive** (e.g., `apache-maven-3.9.6-bin.zip`)

### Step 2: Extract Maven

1. Extract the zip file to `C:\Program Files\Apache\maven`
2. You should have: `C:\Program Files\Apache\maven\bin\mvn.cmd`

### Step 3: Set Environment Variables

1. Press `Win + X` and select **"System"**
2. Click **"Advanced system settings"**
3. Click **"Environment Variables"**
4. Under **System Variables**, click **"New"**:
   - Variable name: `MAVEN_HOME`
   - Variable value: `C:\Program Files\Apache\maven`
5. Find **"Path"** in System Variables, click **"Edit"**
6. Click **"New"** and add: `%MAVEN_HOME%\bin`
7. Click **OK** on all dialogs

### Step 4: Verify Installation

Open a **new** Command Prompt and run:
```cmd
mvn -version
```

---

## Option 3: Use IDE (Easiest!)

If you have **IntelliJ IDEA**, **Eclipse**, or **VS Code** with Java extensions:

### IntelliJ IDEA
1. Open the project folder
2. Wait for Maven to sync automatically
3. Right-click on `RestapiAppApplication.java`
4. Select **"Run 'RestapiAppApplication'"**

### Eclipse
1. Import as **"Existing Maven Project"**
2. Right-click on project → **"Run As"** → **"Spring Boot App"**

### VS Code
1. Install **"Extension Pack for Java"**
2. Install **"Spring Boot Extension Pack"**
3. Open project folder
4. Press `F5` to run

---

## Option 4: Use Spring Boot Maven Wrapper (No Maven Install Needed!)

If your project has `mvnw.cmd` (Maven Wrapper):

```cmd
.\mvnw.cmd spring-boot:run
```

If not, let me create it for you!

---

## After Maven is Installed

### 1. Setup Database

```bash
mysql -u root -p < database_schema.sql
```

Or manually in MySQL:
```sql
CREATE DATABASE expensedb;
USE expensedb;
-- Run the CREATE TABLE statement from database_schema.sql
```

### 2. Configure Database

Edit `src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=your_password
```

### 3. Run Application

```bash
mvn spring-boot:run
```

### 4. Access Application

Open browser: http://localhost:9080

---

## Troubleshooting

### Maven command not found after installation
- Close and reopen your terminal
- Verify PATH includes Maven bin directory
- Run: `echo %PATH%` (should include Maven)

### Java not found
Install Java 21:
```powershell
choco install openjdk21 -y
```

Or download from: https://adoptium.net/

### Port 9080 already in use
Change port in `application.properties`:
```properties
server.port=8080
```

Update `app.js` line 2:
```javascript
const API_BASE_URL = 'http://localhost:8080/api/expenses';
```

---

## Quick Start Checklist

- [ ] Java 21 installed (`java -version`)
- [ ] Maven installed (`mvn -version`)
- [ ] MySQL running
- [ ] Database `expensedb` created
- [ ] Application properties configured
- [ ] Run `mvn spring-boot:run`
- [ ] Open http://localhost:9080

---

## Need Help?

If you're still having issues:

1. **Check Java**: `java -version` (should be 21+)
2. **Check Maven**: `mvn -version`
3. **Check MySQL**: `mysql -u root -p`
4. **Check Port**: Make sure 9080 is free

For more details, see `README.md` and `SETUP_GUIDE.md`
