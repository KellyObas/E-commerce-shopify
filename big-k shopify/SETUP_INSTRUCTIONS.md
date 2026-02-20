# Big-k shopify - Backend Setup Instructions

## Overview

Your e-commerce application now has a complete backend system with:
- User registration and login
- Admin panel for product management
- Secure database with Row Level Security
- Product CRUD operations

## Getting Started

### 1. User Registration

Visit `/auth.html` to create a new account. Users can:
- Register with email and password
- Login to existing accounts
- Access their shopping experience

### 2. Making a User an Admin

After registering your first user, you need to promote them to admin status:

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Navigate to your project
3. Go to the **SQL Editor**
4. Run this SQL query (replace the email with your user's email):

```sql
UPDATE profiles
SET is_admin = true
WHERE email = 'your-email@example.com';
```

Alternatively, you can use the Supabase Table Editor:
1. Go to **Table Editor** > **profiles**
2. Find your user by email
3. Check the `is_admin` checkbox
4. Save changes

### 3. Accessing the Admin Panel

Once you're an admin:
1. Login at `/auth.html`
2. You'll be automatically redirected to `/admin.html`
3. From there you can:
   - View all products
   - Add new products
   - Edit existing products
   - Delete products

## Features

### For Customers
- Browse products
- Search and filter products
- Add items to cart
- Secure checkout process
- User account management

### For Admins
- Full product management dashboard
- Add/Edit/Delete products
- Manage product details:
  - Name and description
  - Category
  - Price and stock levels
  - Product images
  - Ratings

## Database Structure

### Tables

**profiles**
- Stores user information
- Links to Supabase Auth users
- Contains admin flag

**products**
- All product information
- Publicly readable
- Admin-only write access

### Security

All tables use Row Level Security (RLS):
- Users can only manage their own profile
- Products are read-only for customers
- Only admins can modify products
- Authentication required for most operations

## Seeding Sample Products

To add sample products to your database, you can run:

```bash
npm run seed
```

Or manually add products through the admin panel.

## Important URLs

- **Homepage**: `/` or `/index.html`
- **Products**: `/products.html`
- **Login/Register**: `/auth.html`
- **Admin Panel**: `/admin.html` (requires admin access)
- **Cart**: `/cart.html`
- **Checkout**: `/checkout.html`

## Need Help?

If you encounter any issues:
1. Check the browser console for errors
2. Verify your Supabase credentials in `.env`
3. Ensure your user has admin privileges
4. Check that RLS policies are enabled in Supabase

## Next Steps

1. Register your first user
2. Promote that user to admin
3. Login and access the admin panel
4. Add your products
5. Start selling!
