# Admin Login Setup

## What's Fixed

The admin login now has a built-in account creation system. You can now:
1. Create a new admin account directly from the login page
2. Login with your credentials
3. Access the product management dashboard

## How to Create Your Admin Account

### Step 1: Go to Admin Login Page
- Visit: `https://mddrops.store/admin`
- Or click "Admin" in the header menu

### Step 2: Create Account
1. Click **"Create one"** (below the Sign In button)
2. You'll see the "Create Admin Account" form
3. Enter:
   - **Email**: Your admin email (e.g., admin@mdstore.com)
   - **Password**: A strong password (minimum 6 characters)
   - **Confirm Password**: Repeat your password
4. Click **"Create Account"**
5. You'll see a success message: "Account created successfully! You can now sign in."

### Step 3: Sign In
1. Click **"Back to Login"**
2. Enter your email and password
3. Click **"Sign In"**
4. You're now logged in to the admin dashboard!

## Features Now Available

✓ Create products with images and videos
✓ Edit existing products
✓ Delete products
✓ Manage inventory
✓ View all products in a table format
✓ Logout when done

## Password Requirements

- Minimum 6 characters
- Must match confirmation password
- Use a strong password with uppercase, lowercase, numbers

## Troubleshooting

### "Invalid Credentials" Error
- Make sure email is spelled correctly
- Check that password is correct (case-sensitive)
- Try in incognito/private window to clear cache

### "Account Already Exists"
- You already created an account with this email
- Try logging in instead of creating a new account

### Can't Create Account
- Check your internet connection
- Make sure Supabase environment variables are set (see DEPLOYMENT.md)
- Try in a different browser

## Notes

- Your account is secure and stored in Supabase
- You can create multiple admin accounts if needed
- Each account is independent
- Account data is private and encrypted

## After Setup

Once logged in, you can:
- Add new products with multiple images and videos
- Set prices and discounts
- Add product sizes and colors
- Mark products as featured or premium
- Manage inventory status

Happy selling!
