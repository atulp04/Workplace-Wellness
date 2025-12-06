import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qoatbbblrhytsxayqtah.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFvYXRiYmJscmh5dHN4YXlxdGFoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTE2OTM4NTgsImV4cCI6MjA2NzI2OTg1OH0.Cwg8s76yUUUT7GBESvjKd3C1_igm1izxl0Yd-Kb4_fA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);