# Supabase Setup Guide

To save orders securely, we are now using Supabase, a scalable backend-as-a-service. Follow these steps to prepare your Supabase project.

## 1. Create a Supabase Project
1. Go to [Supabase](https://supabase.com/) and sign in.
2. Click **New Project** and select your organization.
3. Choose a detailed name, enter a secure password for the database, and select a region close to your users.
4. Wait for the project setup to finish.

## 2. Setting Up Environment Variables
Once your project is ready:
1. Open the project dashboard and go to **Settings** > **API**.
2. Locate the **Project URL** and **anon public** API key.
3. Open the `.env.example` file (or your actual environment configuration) in your project.
4. Alternatively, use AI Studio to set these secrets or just tell me and I can set them up for you.

You'll need these two variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## 3. Create the Database Table

To receive orders properly, you must create an `orders` table.

1. In Supabase, go to the **SQL Editor** on the left menu.
2. Click **New query** and paste the following SQL command:

```sql
create table orders (
  id uuid default gen_random_uuid() primary key,
  first_name text not null,
  last_name text not null,
  email text not null,
  street_address text not null,
  city text not null,
  zip_code text not null,
  items text not null,
  total_amount numeric not null,
  payment_method text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Note: The orders table is secured so that an anonymous user can't read all orders.
-- Optional: if you want completely open access for inserts (e.g. anonymous frontend users), 
-- you may need to enable Row Level Security and add a policy:
alter table orders enable row level security;
create policy "Enable insert for anonymous users" on orders for insert with check (true);
```

3. Click **Run**. If it executes successfully, the `orders` table is now ready to accept your app's checkout payloads.
