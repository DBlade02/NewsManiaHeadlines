# MySQL Setup Guide

## ✅ Your MySQL Database is Ready!

Since you already have MySQL Workbench and the `newsmania` database, we just need to configure the connection.

---

## 🔧 Configuration

### Step 1: Update Database Credentials

Open `backend/database.js` and update these lines:

```javascript
const dbConfig = {
    host: 'localhost',
    user: 'root',           // Your MySQL username
    password: '',           // YOUR MySQL password here
    database: 'newsmania',  // Already exists!
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};
```

**IMPORTANT:** Add your MySQL password in the `password` field!

---

## 📊 Database Schema

The `users` table will be created automatically when you start the server. Here's the structure:

```sql
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    profile_image LONGTEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🚀 Installation & Running

### Step 1: Install MySQL Dependencies
```bash
cd c:\Users\BLADE\Downloads\NewsMania-Headlines-main\backend
npm install
```

This will install:
- `mysql2` - MySQL database driver
- All other dependencies (express, bcrypt, jwt, etc.)

### Step 2: Start Backend Server
```bash
npm start
```

You should see:
```
✅ Connected to MySQL database
✅ Users table ready
🚀 Server running on http://localhost:8080
📊 Database: MySQL (newsmania)
✅ Ready to accept requests!
```

---

## ✅ Verify in MySQL Workbench

After starting the server, you can verify the table was created:

1. Open MySQL Workbench
2. Connect to your local MySQL server
3. Select `newsmania` database
4. Run this query:
```sql
SHOW TABLES;
```

You should see `users` table listed.

To view the structure:
```sql
DESCRIBE users;
```

---

## 🧪 Test the System

### Test 1: Sign Up
1. Start frontend: `python -m http.server 8000`
2. Go to: `http://localhost:8000/auth.html`
3. Sign up with your details
4. Check MySQL Workbench - new user should appear in `users` table!

### Test 2: View Users in MySQL
```sql
SELECT id, name, email, phone, created_at FROM users;
```

### Test 3: Login
Login with the email/password you just created.

---

## 🔍 Troubleshooting

### Error: "Access denied for user 'root'@'localhost'"
**Problem**: Wrong MySQL password  
**Solution**: Update `password` field in `database.js` with your actual MySQL password

### Error: "Cannot find module 'mysql2'"
**Problem**: Dependencies not installed  
**Solution**: Run `npm install` in backend folder

### Error: "Unknown database 'newsmania'"
**Problem**: Database doesn't exist  
**Solution**: Create it in MySQL Workbench:
```sql
CREATE DATABASE newsmania;
```

### Error: "ECONNREFUSED"
**Problem**: MySQL server not running  
**Solution**: Start MySQL service:
- Windows: Services → MySQL → Start
- Or start from MySQL Workbench

---

## 🔒 Security Best Practices

### For Development:
Current setup is fine for local development.

### For Production:
1. **Never commit passwords to Git**
   - Use environment variables
   ```javascript
   password: process.env.MYSQL_PASSWORD
   ```

2. **Create separate MySQL user** (not root)
   ```sql
   CREATE USER 'newsmania_user'@'localhost' IDENTIFIED BY 'secure_password';
   GRANT ALL PRIVILEGES ON newsmania.* TO 'newsmania_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

3. **Use `.env` file**
   ```
   MYSQL_HOST=localhost
   MYSQL_USER=newsmania_user
   MYSQL_PASSWORD=secure_password
   MYSQL_DATABASE=newsmania
   ```

---

## 📝 Advantages of MySQL over SQLite

✅ **Better for production** - Handles concurrent users  
✅ **More powerful** - Advanced queries and indexing  
✅ **You already have it!** - MySQL Workbench installed  
✅ **Visual management** - Easy to view/edit data  
✅ **Scalable** - Ready for larger applications  

---

**That's it!** Your backend now uses MySQL. 🎉

Just remember to:
1. Add your MySQL password in `database.js`
2. Run `npm install` to get mysql2 package
3. Start the server!
